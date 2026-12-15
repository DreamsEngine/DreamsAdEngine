# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

Combined release covering GPT modernization (PR #3) and Phase 3a
diagnostics (PR #5). All changes are additive — no public API
removals, no renames. Target version: `0.7.0`.

### Added

- **Lifecycle event coverage** — three new CustomEvents complete the
  funnel:
  - `ad:requested` — GPT `slotRequested` (ad request sent to GAM)
  - `ad:response` — GPT `slotResponseReceived` (response received,
    fires before `ad:rendered`; useful for latency measurement)
  - `ad:loaded` — GPT `slotOnload` (creative iframe finished loading;
    distinct from `ad:rendered`, pairs well with INP/LCP attribution)
  - Firing order on fill: `ad:requested → ad:response → ad:rendered →
    ad:loaded → ad:viewable`. On no-fill, stops at `ad:rendered`.
  - Listeners are removed in `disconnectedCallback` alongside the
    existing event teardown.
- **`ad:error` CustomEvent** — every lifecycle failure now dispatches
  a structured event on the host with typed payload:
  ```ts
  interface AdErrorEventDetail {
    slotId: string;
    adUnit: string;
    phase: AdErrorPhase;
    error: Error | string;
    recoverable: boolean;
  }
  type AdErrorPhase =
    | "config-resolution" | "targeting-resolution"
    | "slot-define" | "slot-display" | "slot-refresh"
    | "apstag-init" | "prebid-init"
    | "out-of-page-define" | "size-mapping";
  ```
  Event bubbles and is `composed: true`, so consumers can listen on
  the component, `document`, or `window`.
- **`window.dataLayer` bridge** — every `ad:error` is mirrored to
  `dataLayer` as `{ event: "dreams_ad_error", phase, slotId, adUnit,
  error_message }`. GTM consumers get errors with no extra wiring.
  Mirrors the existing `prebid_bid_won` pattern.
- **Debug toggle**, with precedence high → low:
  1. `DreamsAdConfig.init({ debug: true | false })` — programmatic;
     explicit boolean wins over URL + window flag.
  2. `?dae-debug=1` URL param — parsed once at module load.
  3. `window.__dreamsDebug = true` — runtime toggleable (auto mode
     only; consumer override via `init({ debug })` still wins).
- **`DreamsAdConfig.openConsole(slotId?)`** — wraps
  `googletag.openConsole()` with `cmd` queueing and a safe fallback
  when the API is unavailable.
- **`Logger.dispatchAdError(host, detail)`** — exported helper. Used
  internally by the component; available for custom integrations
  (custom elements that want to emit `ad:error` on their own slots).
- **`collapseEmptyDivs` config option** — replaces the deprecated
  `pubads().collapseEmptyDivs()` via GPT's modern `setConfig({
  collapseDiv })` API. Accepts `"DISABLED"` (default, preserves
  current CLS-reserve behavior), `"AFTER_FETCH"`, or `"BEFORE_FETCH"`.
- **Explicit `pubads().enableSingleRequest()`** — SRA is GPT's default,
  but documenting the intent guards against future default changes
  and matches Google's published best practice.
- **`PageSettingsConfig` interface** — typed replacement for the loose
  `Record<string, unknown>` on `Googletag.setConfig`. Typed-key
  autocomplete for known fields (`lazyLoad`, `threadYield`,
  `collapseDiv`, `pps`) plus index signature for forward compatibility.
- **CLS reserve fallback** — when no responsive `mapping` is configured,
  reserve `min-height` now derives from the maximum non-tracking-pixel
  height in the `sizing` attribute (was a flat 2px). Eliminates a
  guaranteed layout shift on fill for consumers using only `sizing`.
- **TypeScript exports** — `AdErrorEventDetail`, `AdErrorPhase`,
  `LoggerConfig`, `PageSettingsConfig`.
- **Window typing** — added `__dreamsDebug?: boolean` to the global
  `Window` interface.
- **Consumer-provided `divId`**: when the `divId` property or attribute
  is set, the component keeps it as the GPT container id instead of
  generating `div-gpt-ad-${adUnit}-${uuid}`. Unset keeps the generated
  id. The id must be unique on the page.
- **Out-of-page `adUnit`**: optional `adUnit` on `InterstitialConfig`
  and `AnchorConfig` (unit code without the network). When set, the
  slot path is `/${networkId}/${adUnit}`; defaults stay
  `${sitePrefix}-is-i` and `${sitePrefix}-is-a`.
- **Page-level targeting**: `targeting?: Record<string, string |
  string[]>` on `AdConfigInit`, applied with `googletag.setConfig({
  targeting })` in the existing config-apply batch. New
  `DreamsAdConfig.setPageTargeting(map)` updates it at runtime through
  `googletag.cmd` (SPA route changes) and `DreamsAdConfig.getTargeting()`
  reads it. `PageSettingsConfig` gains a typed `targeting` key.
- **Refresh policy options** on `RefreshConfig`, all off by default:
  - `maxRefreshes`: per-slot cap per pageview, reset on SPA navigation
    (0 or unset: no cap).
  - `backfillOnly`: refresh a slot only if its last `slotRenderEnded`
    had `isBackfill === true`.
  - `pauseWhenHidden`: skip refresh cycles while `document.hidden`.
  - New `RefreshManager.markRendered(slotId, isBackfill)` and
    `RefreshManager.resetPageview()`, called by the component from
    `slotRenderEnded` and the SPA navigation teardown.
    `resetPageview()` also clears the viewability gate, so a reused
    `divId` must be viewable again on the new page before it refreshes.
- **`keepEmptyReserve` config option** (default `false`): when `true`,
  an empty or 1x1 `slotRenderEnded` no longer resets the min-height of
  the slot container and `.dae-serving`, so the reserve stays in place.
  The default keeps today's collapse. `collapseEmptyDivs` JSDoc and the
  README "CLS Prevention" section now state that `"DISABLED"` only
  stops GPT collapsing the div. New `DreamsAdConfig.getKeepEmptyReserve()`.
- **`navigationScope` config option** (default `"href"`): which part of
  the URL starts a new pageview on SPA navigation. `"path+search"`
  ignores hash-only changes; `"path"` also ignores query-only changes,
  such as a "load more" control that writes `?page=2` with
  `history.replaceState`. The default keeps today's behaviour. New
  `DreamsAdConfig.getNavigationScope()` and exported `NavigationScope`
  type.
- **`ipEndpoint` config option** (default unset): a same-origin URL
  that returns the visitor's IP encrypted for Google
  (`{"ip": "<payload>"}`, Google's publisher-provided IP). When set,
  each pageview's first ad requests (slots and out-of-page formats) wait
  at most 300 ms per pageview for it (a navigation during the wait
  starts a new request), then call `googletag.setConfig({ ipAddress })`,
  or `ipAddress: null` when the answer is missing or invalid. One
  request per pageview, fetched again after SPA navigation (the old
  request is aborted), never stored, and skipped while a privacy flag
  restricts processing (`restrictDataProcessing`,
  `childDirectedTreatment`, `underAgeOfConsent`, `nonPersonalizedAds`,
  `limitedAds`); turning one on clears a sent IP at once. Slot
  containers and their CLS reserve still render immediately. New
  `DreamsAdConfig.getIpEndpoint()`, `DreamsAdConfig.onChange()` and
  exported `IpAddressService`.

### Changed

- **`setPrivacy()` merges instead of replacing**, matching GPT's
  `setPrivacySettings()`: keys not passed keep their value. A forced
  re-init carries the current privacy settings over and merges any it
  passes, sending those to GPT. `PrivacyConfig` gains
  `nonPersonalizedAds` and `limitedAds`, and accepts `null` for
  `childDirectedTreatment` and `underAgeOfConsent` (clears them).
- **Console output now routed through `Logger`** — nine internal
  `console.warn` / `console.error` sites in `ad.component.ts` (8) and
  `config.provider.ts` (1) now go through `Logger.warn` / `Logger.error`
  / `Logger.dispatchAdError`. Production effect:
  - In dev: unchanged; warnings still appear in console.
  - In prod: warnings are now suppressed by default (Logger auto mode).
    Errors still emit. Re-enable verbose output via the debug toggle
    when you need it.
  - Consumers that depended on `console.warn` from the component as a
    signal in production logs should switch to `ad:error` listeners —
    more reliable, structured, includes phase metadata.
- **`firstUpdated` reordered** — `divId` is now assigned *before*
  targeting resolution and APS/Prebid init, so `ad:error` dispatches
  from those phases carry a stable `slotId` instead of an empty string.
- **GPT calls wrapped in granular `try/catch`** — 11 previously
  unprotected call sites now dispatch `ad:error` with a specific
  `phase`:
  - `defineSlot().addService()` → `slot-define` (non-recoverable)
  - `slot.setConfig({ targeting })` → `targeting-resolution` (recoverable)
  - `googletag.display()` → `slot-display`
  - `pubads().refresh([slot])` (both bid-path and direct sites) →
    `slot-refresh`
  - All three `defineOutOfPageSlot()` calls (interstitial, top anchor,
    bottom anchor) → `out-of-page-define`
  - `sizeMapping().build()` → `size-mapping` (recoverable — slot
    still renders with base `sizing`)
  - APS `init()` + `setDisplayBids()` → `apstag-init` (recoverable)
  - Prebid `que.push`, `setTargetingForGPTAsync`, `requestBids`,
    inner setConfig → `prebid-init` (recoverable)
  - Outer setTimeout catch-all → `slot-define` (non-recoverable)
- **Targeting timeout surfaces as `ad:error`** —
  `DreamsTargetingService.getTargeting()` still resolves with
  `{ targeting: [], source: "timeout" }` when `window.dfp[@context]`
  never appears, but the component now also dispatches `ad:error` with
  `phase: "targeting-resolution"`, `recoverable: true`. Slots still
  render with no targeting; CMS setup issues are detectable without
  diffing analytics.

### Fixed

- **Google vignette no longer tears down every slot.** GPT adds
  `#google_vignette` to the URL while an AdX vignette covers the page.
  The SPA navigation handler took that hash change as a new pageview and
  destroyed every slot under the vignette. The engine now ignores that
  hash under every `navigationScope`, so closing the vignette also
  leaves the slots alone.

## [0.6.4] - 2026-05-12

### Changed

- Default value of `--dae-ad-serving-before-content` changed from
  `"[AD]"` to `""`. The `.dae-serving::before` overlay no longer
  renders dev-debug placeholder text out of the box. Consumers can
  still opt in by setting `--dae-ad-serving-before-content: "Sponsored"`
  (or any other label) on the host element. No API surface change.

## [0.6.3] - 2026-05-12

### Fixed

- **`querySelector` chokes on slash chars in CONTAINER_ID**
  (`SyntaxError: Failed to execute 'querySelector' on 'Element'`).
  The slot's container `id` embeds the GAM ad unit path
  (e.g. `div-gpt-ad-/21825384248/c360_default_box_a-<uuid>`), and
  `/` is not a valid CSS-identifier character. Switched two callsites
  in `slotRenderEnded` (container resize + legacy viewability hook)
  from `this.querySelector(\`#${CONTAINER_ID}\`)` to
  `document.getElementById(CONTAINER_ID)`, matching the existing
  guard at line 507. Observed as a GPT `slotRenderEnded` listener
  exception in production consoles; was silently swallowed by GPT
  but prevented container resize for slot ids containing `/`.
- **Prebid init: malformed `prebidConfig` JSON no longer bubbles**
  through the `pbjs.que` callback as an unhandled error. Wrapped the
  inner body in try/catch with a `console.warn` so a typo in the
  config string degrades to a one-line warning instead of breaking
  the prebid queue for the rest of the page.

## [0.6.2] - 2026-05-12

### Fixed

- **Init race when `DreamsAdConfig.init()` is not called before mount**
  (`TypeError: Cannot read properties of undefined (reading 'push')`).
  `#initGoogleTag` now runs `enableServices` synchronously regardless
  of config state, guaranteeing `window.dreamsAllSlots` and
  `window.dreamsSlotsToUpdate` exist before any slot push from
  `#renderSlot`. Config-dependent settings (`setConfig`,
  `setCentering`, `setPrivacySettings`, out-of-page slots) are
  applied in a second `googletag.cmd` push — either synchronously
  when config is already initialized, or after `whenReady()`
  resolves for consumers that init config after mount. Guarded by a
  new `configApplied` static flag for idempotency.
- Without `DreamsAdConfig.init()`, the library now falls back to a
  safe "no lazy load" default (calls `disableInitialLoad()`).
  Consumers that need lazy load MUST call `DreamsAdConfig.init()`
  before mounting `<dreams-ad-engine>`.

## [0.6.1] - 2026-05-12

### Fixed

- **GPT `Slot.setTargeting` deprecation (#171)**: Migrated the two
  remaining call sites to `slot.setConfig({ targeting })`, the
  documented replacement.
  - `ad.component.ts` — per-slot targeting collapses into one
    `setConfig({ targeting })` call instead of N `setTargeting` calls.
  - `refresh.service.ts` — `refresh_count` now applied via
    `setConfig({ targeting: { refresh_count } })`. `setConfig` merges
    with existing slot targeting, preserving prior behavior.
- TypeScript: `Slot.setConfig` added to the GPT type surface;
  `Slot.setTargeting` retained as `@deprecated` so downstream consumers
  see the warning in their editor.
- Interstitial deprecation warning now references `ad-slot="interstitial"`
  to match the renamed attribute (was stale `slot="interstitial"`).

## [0.6.0] - 2026-05-12

### Added

- **Prebid.js header bidding (opt-in)**: parallel auction alongside Amazon APS
  - New `<dreams-ad-engine>` attributes:
    - `prebid` (Boolean, default `false`) — enables Prebid for the slot
    - `prebidConfig` (String JSON) — global config passed to `pbjs.setConfig()`; parsed once via `static initialized_prebid` guard
    - `bidders` (String JSON) — array of `{ bidder, params }` becomes the `bids` array in the per-slot adUnit definition
  - When both `apstag` and `prebid` are enabled, the component runs
    `apstag.fetchBids` and `pbjs.requestBids` concurrently and refreshes GPT
    once both settle (or the shared `bidTimeout + 500ms` fires). Order on
    refresh: `pbjs.setTargetingForGPTAsync` → `apstag.setDisplayBids` →
    `googletag.pubads().refresh`.
  - `bidWon` events are forwarded to `window.dataLayer` as
    `{ event: "prebid_bid_won", bidder, cpm, currency, ad_unit, size }` for
    attribution.
  - Library does **not** inject the pbjs script. Consumers load their own
    custom-built `window.pbjs` (each publisher picks its own bidder adapters).
  - Backward compatible: when `prebid` is absent, behavior is identical to
    0.5.x. APS-only and no-bidder consumers see zero change.
- TypeScript: extended `Window` with `pbjs?: any` and `dataLayer?: any[]`.

## [0.5.10] - 2026-03-20

### Changed

- Republish of 0.5.9 with corrected version metadata. No behavior change.

## [0.5.9] - 2026-03-20

### Fixed

- Replace `requestAnimationFrame` with `setTimeout(0)` for GPT slot
  registration. `rAF` never fires in background tabs, silently preventing
  slot registration when pages loaded unfocused.

## [0.5.8] - 2026-03-18

### Fixed

- Surface silent errors in the slot-registration callback with try/catch
  and a defensive `googletag.cmd` existence check.
- Collapse 1×1 tracking pixels to zero height like empty slots so they
  don't reserve space in the layout.

## [0.5.7] - 2026-03-18

### Fixed

- Deferred-render architecture: `render()` returns empty until `ready=true`
  (set after config and targeting resolve). Eliminates the React
  hydration mismatch (#418) caused by Lit light-DOM `render()` running
  during SSR, and prevents the "slot div not in DOM" error caused by
  re-renders displacing the imperatively-appended GPT container.
- Loader and skeleton are now hidden imperatively via `style.display` on
  `slotRenderEnded` instead of via a reactive `adLoaded` state.

## [0.5.6] - 2026-03-18

### Fixed

- Use `event.size` from `slotRenderEnded` as the source of truth for
  creative dimensions. Stop reading iframe attributes (always 1×1 from
  GPT). Iframe inline styles are forced to match `event.size`.
  `ResizeObserver` remains as a fallback for expandable creatives.

## [0.5.5] - 2026-03-18

### Fixed

- Move `.dae-slot` (GPT container) inside `.dae-serving` (CLS reserve)
  so the ad fills the reserved space instead of stacking vertically at
  double height. Empty slots collapse both to zero.

## [0.5.4] - 2026-03-18

### Fixed

- Three-tier size detection for rich-media creatives (Flashtalking,
  Sizmek, Celtra) that report 1×1 to `slotRenderEnded` then expand via
  internal JS:
  1. Immediate read of `offsetWidth` / inline styles / attributes.
  2. `requestAnimationFrame` pass for GPT post-callback inline styles.
  3. `ResizeObserver` (auto-disconnect after 10s) for async expansion.

## [0.5.3] - 2026-03-18

### Fixed

- Light-DOM `defineSlot`-before-DIV race condition. GPT threw "could not
  find div" when `googletag.cmd.push` ran before the imperatively-appended
  ad container was committed to the DOM. Three-layer fix:
  - `await this.updateComplete` before `#renderSlot()` flushes Lit
    re-renders.
  - `requestAnimationFrame` before `googletag.cmd.push` ensures DOM commit.
  - `document.getElementById` guard before `defineSlot` fails safe.

## [0.5.2] - 2026-03-18

### Changed

- Version bump to refresh README on npm; no code change.

## [0.5.1] - 2026-03-18

### Fixed

- Light-DOM style injection — `<style>` block now appended to
  `document.head` (in shadow DOM it was silently dropped after the
  0.5.0 migration).
- Guard `googletag.setConfig` existence, fall back to legacy
  `enableLazyLoad` when absent.
- Guard out-of-page slot re-registration with a static flag so SPA
  navigation doesn't re-create interstitials.
- Throttle `slotVisibilityChanged` dispatches to 25% threshold
  crossings instead of every pixel.
- Fix `--dae-min-heigh` typo → `--dae-min-height`.
- Downgrade `contain: content` → `contain: layout style` to allow
  expandable creatives to render outside the slot bounds.
- Refactor `dae-loader` shimmer to use `transform` (compositor-only).
- Add `prefers-reduced-motion` media query.
- Namespace skeleton classes and keyframes with `dae-` prefix to
  prevent publisher CSS collisions.
- Add `max-width: 100%` to skeleton for mobile overflow.
- Add ARIA `role="complementary"` + `aria-label` on the ad container.
- Remove stale `interstitial` case from `getSkeletonDimensions`.
- Remove orphaned `pinno-ad-container` class.

### Changed

- Updated TypeScript declarations to match the v0.5.0 surface.

## [0.5.0] - 2026-03-18

### Changed

- **BREAKING — Shadow DOM → Light DOM**: `DreamsAdComponent` and
  `DreamsAdSkeleton` now disable the shadow root so third-party
  viewability vendors (IAS, MOAT, DoubleVerify) can traverse the slot.
  Internal CSS classes were renamed with a `dae-` prefix
  (`.dae-container`, `.dae-label`, `.dae-loader`, `.dae-serving`,
  `.dae-slot`) to avoid colliding with publisher CSS.
- **GPT `setConfig` migration**: Replaced `pubads().enableLazyLoad()`
  with `googletag.setConfig({ lazyLoad })` per GPT's deprecation
  notice. A legacy fallback is retained for older GPT loaders.

### Added

- **CLS reserve**: Reserve `min-height` from the largest creative in
  the matched responsive size mapping. Collapse to zero on empty fill.
- **Privacy controls**: `privacy` config object passed to
  `pubads().setPrivacySettings()`.
- **Thread yield**: `threadYield: true` opts into GPT's
  `ENABLED_ALL_SLOTS` thread-yield mode for INP improvements.
- **GPT-native viewability**: New `ad:viewable`, `ad:visibility`, and
  enriched `ad:rendered` (with `advertiserId`, `creativeId`,
  `lineItemId`, `isBackfill`) CustomEvents emitted from GPT's
  `impressionViewable`, `slotVisibilityChanged`, and `slotRenderEnded`
  listeners. `ViewabilityService.track()` is deprecated in favor of
  these native events.
- **Out-of-page slots**: Interstitial and anchor ads now use
  `googletag.defineOutOfPageSlot()` instead of a 1×1 `defineSlot`.
  Configurable via `DreamsAdConfig.init({ interstitial: { ... },
  anchor: { ... } })`. `<dreams-ad-engine slot="interstitial">` is
  deprecated.
- **Viewability-gated refresh**: `RefreshManager` only refreshes slots
  that have received an `impressionViewable` event (per GAM policy).
  Tracks a `refresh_count` targeting key for reporting. Opt-in via
  `viewabilityGated` (default true).
- New TypeScript exports for the v0.5.0 surface.

### Migration notes

- If you styled internal parts via `::part(...)` or via shadow-DOM
  selectors (`:host`, etc.), those will no-op. The component renders
  in light DOM, so use the public `--dae-*` custom properties (see
  `src/features/dreamsAdEngine/styles/ad.styles.css`) or target the
  `dae-` classes directly.
- Replace `slot="interstitial"` usage with
  `DreamsAdConfig.init({ interstitial: { enabled: true } })`.

## [0.4.7] - 2026-03-18

### Fixed

- `pubads().updateCorrelator()` is now called on SPA navigation so
  GAM treats route changes as a new pageview for reporting.

### Changed

- Expanded GPT TypeScript interfaces; added `updateCorrelator` to
  `PubAdsService`.

## [0.4.6] - 2026-03-18

### Fixed

- Read iframe dimensions for container sizing so the GPT container
  matches the rendered creative when `event.size` is unavailable.

## [0.4.5] - 2026-03-18

### Fixed

- Resize the GPT container to match the rendered creative.

## [0.4.4] - 2026-03-18

### Fixed

- Race condition between `<dreams-ad-engine>` mount and
  `DreamsAdConfig.init()`: components now `await
  DreamsAdConfig.whenReady()` before resolving named slots.

## [0.4.2] - 2026-03-18

### Changed

- Rewrote README for the v0.4.x API.

## [0.4.1] - 2026-03-17

### Fixed

- GPT lifecycle for APS rendering and slot dimensions. Calls
  `disableInitialLoad()` before `enableServices()` so `display()` only
  registers slots without fetching; all fetches go through explicit
  `refresh()`. Fixes the double-request bug when APS is enabled.
- Move `enableLazyLoad()` and `setCentering()` from per-slot
  `renderSlot()` to `initGoogleTag()` before `enableServices()` per
  GPT requirements. New `lazyLoad` and `centering` options on
  `DreamsAdConfig`.
- Set `min-height: 2px` on slot divs to prevent 0×0 collapse that
  blocks GPT iframe creation. Remove duplicate
  `addService(pubads())` call.

## [0.4.0] - 2026-03-10

### Added

- **SSR-safe server entry**: New `./server` export resolves to a
  pure-TypeScript bundle (`dist/dreams-ad-engine-server.js`) exporting
  only `DreamsAdConfig`, `DreamsTargetingService`, types, and
  constants. Imports nothing browser-only, fixing Next.js App Router
  builds that crash on `customElements`.

### Changed

- Upgrade Lit to 3.3.2, TypeScript to 5.9.3, Vite to 7.3.1, Biome to
  2.4.6. Remove dead `cz-conventional-changelog` devDep.

## [0.3.0] - 2026-02-02

### Added

- **Viewability Service (`ViewabilityService`)**: IAB-compliant viewability tracking
  - Tracks 50% visibility for 2+ seconds (configurable)
  - Uses IntersectionObserver for efficient tracking
  - Emits `viewability:viewable`, `viewability:hidden`, `viewability:impression` events
  - Methods: `track()`, `untrack()`, `getMetrics()`, `getAllMetrics()`, `configure()`

- **Skeleton Component (`DreamsAdSkeleton`)**: Loading placeholder with shimmer animation
  - Responsive sizing based on slot type and viewport
  - Helper function `getSkeletonDimensions()` for dynamic sizing
  - Automatic show/hide based on ad slot render events

- **Ad Block Detector (`AdBlockDetector`)**: Three-method detection service
  - Tests googletag availability, bait element injection, and fetch requests
  - Returns confidence level and detection methods
  - Configurable via `configure()` method

- **Refresh Manager (`RefreshManager`)**: Safe auto-refresh with safeguards
  - Enforces 30-second minimum interval
  - Checks page visibility before refresh
  - Configurable slots and intervals
  - Emits `adrefresh:before` and `adrefresh:after` events

- **Sticky Manager (`StickyManager`)**: Smart sticky ads
  - Configurable positions, offsets, and transitions
  - Dynamic header height detection
  - Tracks sticky time metrics
  - Emits `sticky:start` and `sticky:end` events

- **Logger (`Logger`)**: Production-aware logging utility
  - Respects `window.DREAMS_AD_DEBUG` flag
  - Auto-detects production environment (localhost detection)
  - Configurable log levels and prefix

- **New component properties**:
  - `trackViewability`: Enable IAB-compliant viewability tracking (default: false)
  - `showSkeleton`: Show loading skeleton while ad loads (default: false)

### Fixed

- **Promise resolution bug in DreamsTargetingService**: Added try-finally pattern to properly clear pending promise
- **Memory leaks**: Added `disconnectedCallback()` with proper cleanup for event listeners and observers
- **SPA navigation handling**: Added popstate, hashchange, and History API interception for proper slot cleanup
- **FirstImpression compatibility**: Check `pubadsReady` before calling `enableServices()` to avoid conflicts
- **APS race condition**: Added timeout fallback if APS bid never resolves
- **JSON parsing errors**: Added try-catch around JSON.parse for mapping, sizing, and targeting
- **Display logic**: Fixed dual-if to if/else to prevent conflicting display states
- **Lazy load scope**: Added global flag to prevent multiple lazy load configurations
- **Config re-initialization**: Added `force` option and warning for duplicate initialization

### Changed

- Improved TypeScript interfaces with `pubadsReady` and `removeEventListener` on GPT types
- All new features are opt-in with disabled defaults for backward compatibility

## [0.2.1] - 2025-01-10

### Fixed

- Build configuration to include dist folder in repository

## [0.2.0] - 2025-01-09

### Added

- **Configuration Provider (`DreamsAdConfig`)**: Centralized configuration management for ad settings
  - Initialize once with `DreamsAdConfig.init()` and use throughout your application
  - Built-in slot presets for common ad positions (top-1 through top-5, box-1 through box-5, footer, interstitial)
  - Runtime slot registration with `registerSlot()`
  - Methods: `getNetworkId()`, `getSitePrefix()`, `getPubId()`, `getSlot()`, `buildAdUnit()`, etc.

- **Targeting Service (`DreamsTargetingService`)**: Automatic targeting with caching and retry logic
  - Polls for `window.dfp["@context"]` with configurable retry settings
  - Caches targeting per URL to avoid redundant polling
  - Builds targeting from page context (postId, catId, tagId, typeId, catName, author, URL)
  - Support for retargeting segments via `window._rl_gen_sg()`
  - Methods: `getTargeting()`, `getTargetingSync()`, `buildFromContext()`, `clearCache()`

- **New component properties**:
  - `slot`: Use named slot configurations (e.g., `slot="top-1"`)
  - `autoTargeting`: Enable automatic targeting from page context

- **TypeScript exports**: Full type definitions for all new interfaces
  - `DFPContext`, `TargetingOptions`, `TargetingResult`
  - `AdConfigInit`, `LazyLoadConfig`, `SlotConfig`

### Changed

- Updated Vite configuration for proper library build output
- Improved TypeScript types for `mapping`, `sizing`, and `targeting` properties
- Component now uses `resolvedTargeting` internally for better state management

### Fixed

- Build configuration now correctly outputs ES module library format

## [0.0.9] - 2024-10-28

### Added

-   Managing CSS styles using variables

### Removed

-   Property minHeight of element

## [0.1.0] - 2024-11-06

### Added

-   Support for amazon apstag

## [0.1.1] - 2024-11-08

### Added

-   Property bidTimeout of amazon apstag

### Fixed

-   Fixed refresh in slot when apstag is used

## [0.1.3] - 2024-11-11

### Fixed

-   Fixed interstitial display

## [0.1.5] - 2024-11-25

### Fixed

-   Fixed initialization of apsgtag

## [0.1.6] - 2024-11-27

### Fixed

-   Multiple initialization of apstag

### Added

-   Property targeting for ads
-   Property setCentering for ads
-   Property enableLazyLoad for ads
-   Property configLazyLoad for ads
