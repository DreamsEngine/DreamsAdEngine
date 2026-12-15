import type { DreamsAdMapping } from "../dreamsAdEngine/types/interfaces";
import { Logger } from "../logging";
import type {
  AdConfigData,
  AdConfigInit,
  AnchorConfig,
  InterstitialConfig,
  LazyLoadConfig,
  NavigationScope,
  PrivacyConfig,
  SlotConfig,
} from "./config.types";
import { DEFAULT_SLOTS } from "./default-mappings";

const DEFAULT_LAZY_LOAD: LazyLoadConfig = {
  fetchMarginPercent: 500,
  renderMarginPercent: 200,
  mobileScaling: 2.0,
};

// Parse `?dae-debug=1` once at module load. Avoids per-call URL parsing
// and locks the URL signal at page-load time (refresh required to flip).
const URL_DEBUG_FLAG: boolean = (() => {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("dae-debug") === "1";
  } catch {
    return false;
  }
})();

export class DreamsAdConfig {
  private static instance: AdConfigData | null = null;
  private static readyResolve: (() => void) | null = null;
  private static readyPromise: Promise<void> =
    DreamsAdConfig.createReadyPromise();

  private static createReadyPromise(): Promise<void> {
    return new Promise((resolve) => {
      DreamsAdConfig.readyResolve = resolve;
    });
  }

  static init(config: AdConfigInit): void {
    // Resolve debug flag first so the "already initialized" warn below
    // honors the new debug preference if a consumer re-inits to enable it.
    DreamsAdConfig.#applyDebug(config.debug);

    // Prevent accidental re-initialization
    if (this.instance && !config.force) {
      Logger.warn(
        "Already initialized. Use { force: true } to override.",
      );
      return;
    }

    // Resolve lazyLoad: new `lazyLoad` takes precedence over deprecated `defaultLazyLoad`
    const reinit = this.instance !== null;

    let resolvedLazyLoad: LazyLoadConfig | false = false;
    if (config.lazyLoad !== undefined) {
      resolvedLazyLoad = config.lazyLoad;
    } else if (config.defaultLazyLoad) {
      resolvedLazyLoad = config.defaultLazyLoad;
    }

    this.instance = {
      networkId: config.networkId,
      sitePrefix: config.sitePrefix,
      pubId: config.pubId || "",
      bidTimeout: config.bidTimeout || 2000,
      lazyLoad: resolvedLazyLoad,
      centering: config.centering ?? false,
      slots: {
        ...DEFAULT_SLOTS,
        ...config.slots,
      },
      privacy: this.instance?.privacy ?? null,
      interstitial: config.interstitial || null,
      anchor: config.anchor || null,
      threadYield: config.threadYield ?? false,
      collapseEmptyDivs: config.collapseEmptyDivs ?? "DISABLED",
      keepEmptyReserve: config.keepEmptyReserve ?? false,
      navigationScope: config.navigationScope ?? "href",
      ipEndpoint: config.ipEndpoint || null,
      targeting: config.targeting || null,
    };

    if (config.privacy) this.#mergePrivacy(config.privacy, reinit);

    if (this.readyResolve) {
      this.readyResolve();
      this.readyResolve = null;
    }

    this.#notify();
  }

  /**
   * Resolve the debug toggle via documented precedence and configure
   * the Logger. Explicit `false` from the consumer overrides URL +
   * window flag; explicit `true` overrides nothing-set.
   */
  static #applyDebug(consumerDebug: boolean | undefined): void {
    // 1. Programmatic — explicit boolean wins.
    if (consumerDebug === true || consumerDebug === false) {
      Logger.configure({
        enabled: consumerDebug,
        verbose: consumerDebug,
      });
      return;
    }
    // 2. URL param (parsed once at module load).
    if (URL_DEBUG_FLAG) {
      Logger.configure({ enabled: true, verbose: true });
      return;
    }
    // 3. window.__dreamsDebug handled inside Logger.shouldLog() at runtime.
    // Nothing to configure — leave Logger at its default auto mode.
  }

  /**
   * Open the GPT Console overlay for ad debugging. Safe to call even
   * when GPT hasn't fully booted — queued onto `googletag.cmd`.
   *
   * https://developers.google.com/publisher-tag/reference#googletag.openConsole
   */
  static openConsole(slotId?: string): void {
    if (typeof window === "undefined" || !window.googletag) {
      Logger.warn("openConsole called but googletag is not available");
      return;
    }
    const gtag = window.googletag as typeof window.googletag & {
      openConsole?: (div?: string) => void;
    };
    window.googletag.cmd.push(() => {
      try {
        if (typeof gtag.openConsole === "function") {
          gtag.openConsole(slotId);
        } else {
          Logger.warn("googletag.openConsole is not available in this build");
        }
      } catch (e) {
        Logger.error("openConsole failed", e);
      }
    });
  }

  private static pendingReady: Promise<void> | null = null;

  /** Resolves when init() has been called. Immediate if already initialized. */
  static whenReady(timeout = 5000): Promise<void> {
    if (this.instance) return Promise.resolve();
    if (this.pendingReady) return this.pendingReady;

    let timeoutId: ReturnType<typeof setTimeout>;

    this.pendingReady = Promise.race([
      this.readyPromise,
      new Promise<void>((_, reject) => {
        timeoutId = setTimeout(
          () =>
            reject(
              new Error(
                "[DreamsAdConfig] init() not called within timeout. Ensure DreamsAdConfig.init() runs before <dreams-ad-engine> elements mount.",
              ),
            ),
          timeout,
        );
      }),
    ]).finally(() => {
      clearTimeout(timeoutId);
      this.pendingReady = null;
    });

    return this.pendingReady;
  }

  static isInitialized(): boolean {
    return this.instance !== null;
  }

  static getNetworkId(): string {
    this.assertInitialized();
    return this.instance!.networkId;
  }

  static getSitePrefix(): string {
    this.assertInitialized();
    return this.instance!.sitePrefix;
  }

  static getPubId(): string | undefined {
    this.assertInitialized();
    return this.instance!.pubId || undefined;
  }

  static getBidTimeout(): number {
    this.assertInitialized();
    return this.instance!.bidTimeout;
  }

  /** @deprecated Use `getLazyLoad()` instead */
  static getDefaultLazyLoad(): LazyLoadConfig {
    this.assertInitialized();
    const ll = this.instance!.lazyLoad;
    return ll || DEFAULT_LAZY_LOAD;
  }

  static getLazyLoad(): LazyLoadConfig | false {
    this.assertInitialized();
    return this.instance!.lazyLoad;
  }

  static getCentering(): boolean {
    this.assertInitialized();
    return this.instance!.centering;
  }

  static getPrivacy(): PrivacyConfig | null {
    this.assertInitialized();
    return this.instance!.privacy;
  }

  static getInterstitial(): InterstitialConfig | null {
    this.assertInitialized();
    return this.instance!.interstitial;
  }

  static getAnchor(): AnchorConfig | null {
    this.assertInitialized();
    return this.instance!.anchor;
  }

  static getThreadYield(): boolean {
    this.assertInitialized();
    return this.instance!.threadYield;
  }

  static getCollapseEmptyDivs(): "DISABLED" | "AFTER_FETCH" | "BEFORE_FETCH" {
    this.assertInitialized();
    return this.instance!.collapseEmptyDivs;
  }

  static getKeepEmptyReserve(): boolean {
    this.assertInitialized();
    return this.instance!.keepEmptyReserve;
  }

  static getNavigationScope(): NavigationScope {
    this.assertInitialized();
    return this.instance!.navigationScope;
  }

  static getIpEndpoint(): string | null {
    this.assertInitialized();
    return this.instance!.ipEndpoint;
  }

  static getTargeting(): Record<string, string | string[]> | null {
    this.assertInitialized();
    return this.instance!.targeting;
  }

  /**
   * Update page-level targeting at runtime (e.g. on SPA route changes).
   * Keys merge with the existing page targeting; keys not passed keep
   * their previous value.
   */
  static setPageTargeting(
    targeting: Record<string, string | string[]>,
  ): void {
    this.assertInitialized();
    this.instance!.targeting = { ...this.instance!.targeting, ...targeting };
    if (typeof window !== "undefined" && window.googletag) {
      window.googletag.cmd.push(() => {
        window.googletag.setConfig({ targeting });
      });
    }
  }

  /**
   * Update privacy settings at runtime. Keys merge with the current ones,
   * as in GPT: keys not passed keep their value, `false` turns a flag off
   * and `null` clears `childDirectedTreatment` or `underAgeOfConsent`.
   */
  static setPrivacy(config: PrivacyConfig): void {
    this.assertInitialized();
    this.#mergePrivacy(config, true);
    this.#notify();
  }

  /**
   * Merge `update` into the stored privacy, skipping undefined keys, and,
   * when `push` is set, send the same keys to GPT so both copies agree.
   */
  static #mergePrivacy(update: PrivacyConfig, push: boolean): void {
    const defined = Object.fromEntries(
      Object.entries(update).filter(([, value]) => value !== undefined),
    ) as PrivacyConfig;
    this.instance!.privacy = { ...this.instance!.privacy, ...defined };
    if (push && typeof window !== "undefined" && window.googletag) {
      window.googletag.cmd.push(() => {
        window.googletag
          .pubads()
          .setPrivacySettings(defined as Record<string, boolean | null>);
      });
    }
  }

  static #listeners = new Set<() => void>();

  /**
   * Call `fn` after every `init()` and `setPrivacy()`, so services that
   * depend on the endpoint or privacy flags can react at once.
   */
  static onChange(fn: () => void): void {
    this.#listeners.add(fn);
  }

  static #notify(): void {
    for (const fn of this.#listeners) {
      try {
        fn();
      } catch (e) {
        Logger.error("config listener failed", e);
      }
    }
  }

  static getSlot(slotName: string): SlotConfig | undefined {
    this.assertInitialized();
    return this.instance!.slots[slotName];
  }

  static getSlotMapping(slotName: string): DreamsAdMapping[] {
    const slot = this.getSlot(slotName);
    if (!slot) {
      throw new Error(`Unknown ad slot: ${slotName}`);
    }
    return slot.mapping;
  }

  static getSlotSizing(slotName: string): number[][] {
    const slot = this.getSlot(slotName);
    if (!slot) {
      throw new Error(`Unknown ad slot: ${slotName}`);
    }
    return slot.sizing;
  }

  static getSlotPosition(slotName: string): string {
    const slot = this.getSlot(slotName);
    return slot?.position || "top";
  }

  static buildAdUnit(slotName: string): string {
    this.assertInitialized();
    const prefix = this.instance!.sitePrefix;

    const slotSuffixes: Record<string, string> = {
      "top-1": "is-t-01",
      "top-2": "is-t-02",
      "top-3": "is-t-03",
      "top-4": "is-t-04",
      "top-5": "is-t-05",
      "box-1": "is-b-01",
      "box-2": "is-b-02",
      "box-3": "is-b-03",
      "box-4": "is-b-04",
      "box-5": "is-b-05",
      footer: "is-f-01",
      interstitial: "is-i",
    };

    const suffix = slotSuffixes[slotName];
    if (!suffix) {
      return `${prefix}-${slotName}`;
    }

    return `${prefix}-${suffix}`;
  }

  static registerSlot(name: string, config: SlotConfig): void {
    this.assertInitialized();
    this.instance!.slots[name] = config;
  }

  static reset(): void {
    this.instance = null;
    this.pendingReady = null;
    this.readyPromise = DreamsAdConfig.createReadyPromise();
  }

  private static assertInitialized(): void {
    if (!this.instance) {
      throw new Error(
        "DreamsAdConfig not initialized. Call DreamsAdConfig.init() first.",
      );
    }
  }
}
