import type { DreamsAdMapping } from "../dreamsAdEngine/types/interfaces";
/** URL part that marks a new pageview; see `AdConfigInit.navigationScope`. */
export type NavigationScope = "href" | "path+search" | "path";
export interface LazyLoadConfig {
    fetchMarginPercent: number;
    renderMarginPercent: number;
    mobileScaling: number;
}
/**
 * GPT privacy settings. Updates merge: keys left out keep their value, as
 * in `pubads().setPrivacySettings()`. `null` clears `childDirectedTreatment`
 * and `underAgeOfConsent`; `false` turns any flag off.
 */
export interface PrivacyConfig {
    restrictDataProcessing?: boolean;
    childDirectedTreatment?: boolean | null;
    underAgeOfConsent?: boolean | null;
    nonPersonalizedAds?: boolean;
    limitedAds?: boolean;
    trafficSource?: boolean;
}
export interface InterstitialConfig {
    enabled: boolean;
    triggers?: string[];
    /**
     * Ad unit code without the network (e.g. `"mysite-is-interstitial"`).
     * Default: `${sitePrefix}-is-i`.
     */
    adUnit?: string;
}
export interface AnchorConfig {
    enabled: boolean;
    position: "top" | "bottom" | "both";
    /**
     * Ad unit code without the network (e.g. `"mysite-is-anchor"`).
     * Default: `${sitePrefix}-is-a`.
     */
    adUnit?: string;
}
export interface SlotConfig {
    mapping: DreamsAdMapping[];
    sizing: number[][];
    position?: "top" | "box" | "footer" | "interstitial";
}
export interface AdConfigInit {
    networkId: string;
    sitePrefix: string;
    pubId?: string;
    bidTimeout?: number;
    /** Enable GPT lazy loading. Must be set before enableServices(). */
    lazyLoad?: LazyLoadConfig | false;
    /** @deprecated Use `lazyLoad` instead */
    defaultLazyLoad?: LazyLoadConfig;
    /** Enable GPT ad centering globally */
    centering?: boolean;
    slots?: Record<string, SlotConfig>;
    /** Set to true to allow re-initialization (overwrites existing config) */
    force?: boolean;
    /**
     * GDPR/CCPA privacy settings. A forced re-init merges them into the
     * current ones, as `setPrivacy()` does, and omitting them keeps the
     * current ones.
     */
    privacy?: PrivacyConfig;
    /** Web interstitial ad configuration */
    interstitial?: InterstitialConfig;
    /** Anchor ad configuration */
    anchor?: AnchorConfig;
    /** Enable scheduler thread yield for INP improvement */
    threadYield?: boolean;
    /**
     * Control empty-slot collapsing via GPT's modern `setConfig({ collapseDiv })`
     * API — the documented replacement for the deprecated
     * `pubads().collapseEmptyDivs()` call.
     *
     * - `"DISABLED"` (default): GPT does not collapse the slot div. The
     *   engine's own reserve still collapses to 0 on an empty or 1x1 render
     *   unless `keepEmptyReserve` is true.
     * - `"AFTER_FETCH"`: collapse after a no-fill response. Denser layout
     *   when fill rate is low, but causes a measurable shift on no-fill.
     * - `"BEFORE_FETCH"`: collapse before fetching; expand only on fill.
     *   Lowest reserved area; highest layout-shift risk.
     */
    collapseEmptyDivs?: "DISABLED" | "AFTER_FETCH" | "BEFORE_FETCH";
    /**
     * Keep the reserved min-height when a slot renders empty or as a 1x1
     * tracking pixel. Default: false (the reserve collapses to 0).
     */
    keepEmptyReserve?: boolean;
    /**
     * Which part of the URL starts a new pageview on SPA navigation, when
     * the engine destroys every slot and resets targeting and refresh state.
     *
     * - `"href"` (default): any URL change, including query and hash.
     * - `"path+search"`: ignore hash-only changes.
     * - `"path"`: ignore query- and hash-only changes, e.g. a "load more"
     *   control that writes `?page=2` with `history.replaceState`.
     *
     * Google's `#google_vignette` hash is never treated as navigation.
     */
    navigationScope?: NavigationScope;
    /**
     * Same-origin URL that returns the visitor's IP encrypted for Google, as
     * JSON `{"ip": "<payload>"}` (publisher-provided IP, Google's "Method 2").
     * When set, each pageview's first ad request waits up to 300 ms for it and
     * sends it through `googletag.setConfig({ ipAddress })`; any other answer
     * or a timeout sends the request without it. The 300 ms runs per
     * pageview: a navigation during the wait starts a new request, so a slot
     * queued before it waits for both. Unset (default) changes nothing. No
     * request is made while `restrictDataProcessing`, `childDirectedTreatment`,
     * `underAgeOfConsent`, `nonPersonalizedAds` or `limitedAds` is on. Call `init()`
     * before the first slot mounts. An IP address is personal data: cover it
     * in the privacy notice before turning this on.
     */
    ipEndpoint?: string;
    /**
     * Page-level key-value targeting, applied once via
     * `googletag.setConfig({ targeting })` when GPT config is applied.
     * Update it on SPA route changes with `DreamsAdConfig.setPageTargeting()`.
     */
    targeting?: Record<string, string | string[]>;
    /**
     * Enable verbose debug logging. Precedence (high → low):
     *   1. `init({ debug: true })` here
     *   2. `?dae-debug=1` URL param (parsed once at init)
     *   3. `window.__dreamsDebug = true` (runtime toggleable)
     * Leave undefined to follow URL / window flag, or to use the default
     * auto mode (dev-only logging).
     */
    debug?: boolean;
}
export interface AdConfigData {
    networkId: string;
    sitePrefix: string;
    pubId: string;
    bidTimeout: number;
    lazyLoad: LazyLoadConfig | false;
    centering: boolean;
    slots: Record<string, SlotConfig>;
    privacy: PrivacyConfig | null;
    interstitial: InterstitialConfig | null;
    anchor: AnchorConfig | null;
    threadYield: boolean;
    collapseEmptyDivs: "DISABLED" | "AFTER_FETCH" | "BEFORE_FETCH";
    keepEmptyReserve: boolean;
    navigationScope: NavigationScope;
    ipEndpoint: string | null;
    targeting: Record<string, string | string[]> | null;
}
