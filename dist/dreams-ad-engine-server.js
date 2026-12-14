var h = (e) => {
  throw TypeError(e);
};
var f = (e, t, i) => t.has(e) || h("Cannot " + i);
var p = (e, t, i) => (f(e, t, "read from private field"), i ? i.call(e) : t.get(e)), g = (e, t, i) => t.has(e) ? h("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i);
var d = (e, t, i) => (f(e, t, "access private method"), i);
const w = {
  enabled: "auto",
  prefix: "[DreamsAdEngine]",
  verbose: !1
}, c = class c {
  /**
   * Configure the logger
   */
  static configure(t) {
    this.config = { ...w, ...t };
  }
  /**
   * Log info message
   */
  static log(t, ...i) {
    this.shouldLog() && console.log(`${this.config.prefix} ${t}`, ...i);
  }
  /**
   * Log warning message
   */
  static warn(t, ...i) {
    this.shouldLog() && console.warn(`${this.config.prefix} ${t}`, ...i);
  }
  /**
   * Log error message (always logs in production, but less verbose)
   */
  static error(t, ...i) {
    this.isProduction() ? console.error(`${this.config.prefix} Error: ${t}`) : console.error(`${this.config.prefix} ${t}`, ...i);
  }
  /**
   * Log verbose/debug message (only when verbose is enabled or runtime forced)
   */
  static debug(t, ...i) {
    this.shouldLog() && (!this.config.verbose && !this.isRuntimeForced() || console.debug(`${this.config.prefix} ${t}`, ...i));
  }
  /**
   * Log a table (useful for metrics)
   */
  static table(t) {
    this.shouldLog() && console.table(t);
  }
  /**
   * Group logs together
   */
  static group(t) {
    this.shouldLog() && console.group(`${this.config.prefix} ${t}`);
  }
  /**
   * End log group
   */
  static groupEnd() {
    this.shouldLog() && console.groupEnd();
  }
  /**
   * Time a operation
   */
  static time(t) {
    this.shouldLog() && console.time(`${this.config.prefix} ${t}`);
  }
  /**
   * End timing
   */
  static timeEnd(t) {
    this.shouldLog() && console.timeEnd(`${this.config.prefix} ${t}`);
  }
  /**
   * Dispatch a structured `ad:error` CustomEvent on the host element and
   * mirror it to `window.dataLayer` for GTM consumers. Also logs the error
   * via Logger.error so it surfaces in console regardless of debug mode.
   *
   * Consumers wire vendor-specific tracking (Sentry, Datadog, etc.) by
   * listening for `ad:error` — the library stays vendor-agnostic.
   */
  static dispatchAdError(t, i) {
    t.dispatchEvent(
      new CustomEvent("ad:error", {
        bubbles: !0,
        composed: !0,
        detail: i
      })
    ), typeof window < "u" && (window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "dreams_ad_error",
      phase: i.phase,
      slotId: i.slotId,
      adUnit: i.adUnit,
      error_message: i.error instanceof Error ? i.error.message : String(i.error)
    })), c.error(
      `[${i.phase}] ${i.slotId || i.adUnit}: ${i.error instanceof Error ? i.error.message : String(i.error)}`
    );
  }
  static shouldLog() {
    return this.config.enabled === !0 ? !0 : this.config.enabled === !1 ? !1 : this.isRuntimeForced() ? !0 : !this.isProduction();
  }
  static isRuntimeForced() {
    return typeof window < "u" && window.__dreamsDebug === !0;
  }
  static isProduction() {
    if (typeof window > "u") return !0;
    const t = window.location.hostname;
    return t !== "localhost" && !t.includes(".local") && !t.includes("127.0.0.1") && !t.includes("192.168.") && !t.includes("0.0.0.0");
  }
};
c.config = w;
let n = c;
const v = {
  "top-1": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [320, 50],
          [320, 100]
        ]
      },
      { viewport: [720, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [920, 250],
          [970, 90],
          [728, 90]
        ]
      },
      {
        viewport: [1280, 0],
        sizing: [
          [920, 250],
          [970, 250],
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [320, 50],
      [320, 100],
      [728, 90],
      [970, 90],
      [920, 250],
      [970, 250]
    ],
    position: "top"
  },
  "top-2": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [300, 250],
          [320, 50]
        ]
      },
      { viewport: [760, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90],
      [970, 90]
    ],
    position: "top"
  },
  "top-3": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [300, 250],
          [320, 50]
        ]
      },
      { viewport: [760, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90],
      [970, 90]
    ],
    position: "top"
  },
  "top-4": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [300, 250],
          [320, 50]
        ]
      },
      { viewport: [760, 0], sizing: [[728, 90]] },
      {
        viewport: [970, 0],
        sizing: [
          [970, 90],
          [728, 90]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90],
      [970, 90]
    ],
    position: "top"
  },
  "top-5": {
    mapping: [
      { viewport: [320, 0], sizing: [[300, 250]] },
      { viewport: [760, 0], sizing: [[728, 90]] }
    ],
    sizing: [
      [300, 250],
      [320, 50],
      [728, 90]
    ],
    position: "top"
  },
  "box-1": {
    mapping: [{ viewport: [320, 0], sizing: [[300, 250]] }],
    sizing: [
      [300, 250],
      [300, 600]
    ],
    position: "box"
  },
  "box-2": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [300, 600],
      [1, 1]
    ],
    position: "box"
  },
  "box-3": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [300, 600],
      [1, 1]
    ],
    position: "box"
  },
  "box-4": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [300, 250],
      [300, 600],
      [1, 1]
    ],
    position: "box"
  },
  "box-5": {
    mapping: [
      {
        viewport: [320, 0],
        sizing: [
          [1, 1],
          [300, 250],
          [300, 600]
        ]
      }
    ],
    sizing: [
      [1, 1],
      [300, 250],
      [300, 600]
    ],
    position: "box"
  },
  footer: {
    mapping: [
      {
        viewport: [0, 0],
        sizing: [
          [320, 50],
          [320, 100]
        ]
      }
    ],
    sizing: [
      [320, 50],
      [320, 100]
    ],
    position: "footer"
  }
}, m = {
  fetchMarginPercent: 500,
  renderMarginPercent: 200,
  mobileScaling: 2
}, b = (() => {
  if (typeof window > "u") return !1;
  try {
    return new URLSearchParams(window.location.search).get("dae-debug") === "1";
  } catch {
    return !1;
  }
})();
var r, y, a, u;
const s = class s {
  static createReadyPromise() {
    return new Promise((t) => {
      s.readyResolve = t;
    });
  }
  static init(t) {
    var o;
    if (d(o = s, r, y).call(o, t.debug), this.instance && !t.force) {
      n.warn(
        "Already initialized. Use { force: true } to override."
      );
      return;
    }
    let i = !1;
    t.lazyLoad !== void 0 ? i = t.lazyLoad : t.defaultLazyLoad && (i = t.defaultLazyLoad), this.instance = {
      networkId: t.networkId,
      sitePrefix: t.sitePrefix,
      pubId: t.pubId || "",
      bidTimeout: t.bidTimeout || 2e3,
      lazyLoad: i,
      centering: t.centering ?? !1,
      slots: {
        ...v,
        ...t.slots
      },
      privacy: t.privacy || null,
      interstitial: t.interstitial || null,
      anchor: t.anchor || null,
      threadYield: t.threadYield ?? !1,
      collapseEmptyDivs: t.collapseEmptyDivs ?? "DISABLED",
      keepEmptyReserve: t.keepEmptyReserve ?? !1,
      navigationScope: t.navigationScope ?? "href",
      ipEndpoint: t.ipEndpoint || null,
      targeting: t.targeting || null
    }, this.readyResolve && (this.readyResolve(), this.readyResolve = null), d(this, r, u).call(this);
  }
  /**
   * Open the GPT Console overlay for ad debugging. Safe to call even
   * when GPT hasn't fully booted — queued onto `googletag.cmd`.
   *
   * https://developers.google.com/publisher-tag/reference#googletag.openConsole
   */
  static openConsole(t) {
    if (typeof window > "u" || !window.googletag) {
      n.warn("openConsole called but googletag is not available");
      return;
    }
    const i = window.googletag;
    window.googletag.cmd.push(() => {
      try {
        typeof i.openConsole == "function" ? i.openConsole(t) : n.warn("googletag.openConsole is not available in this build");
      } catch (o) {
        n.error("openConsole failed", o);
      }
    });
  }
  /** Resolves when init() has been called. Immediate if already initialized. */
  static whenReady(t = 5e3) {
    if (this.instance) return Promise.resolve();
    if (this.pendingReady) return this.pendingReady;
    let i;
    return this.pendingReady = Promise.race([
      this.readyPromise,
      new Promise((o, l) => {
        i = setTimeout(
          () => l(
            new Error(
              "[DreamsAdConfig] init() not called within timeout. Ensure DreamsAdConfig.init() runs before <dreams-ad-engine> elements mount."
            )
          ),
          t
        );
      })
    ]).finally(() => {
      clearTimeout(i), this.pendingReady = null;
    }), this.pendingReady;
  }
  static isInitialized() {
    return this.instance !== null;
  }
  static getNetworkId() {
    return this.assertInitialized(), this.instance.networkId;
  }
  static getSitePrefix() {
    return this.assertInitialized(), this.instance.sitePrefix;
  }
  static getPubId() {
    return this.assertInitialized(), this.instance.pubId || void 0;
  }
  static getBidTimeout() {
    return this.assertInitialized(), this.instance.bidTimeout;
  }
  /** @deprecated Use `getLazyLoad()` instead */
  static getDefaultLazyLoad() {
    return this.assertInitialized(), this.instance.lazyLoad || m;
  }
  static getLazyLoad() {
    return this.assertInitialized(), this.instance.lazyLoad;
  }
  static getCentering() {
    return this.assertInitialized(), this.instance.centering;
  }
  static getPrivacy() {
    return this.assertInitialized(), this.instance.privacy;
  }
  static getInterstitial() {
    return this.assertInitialized(), this.instance.interstitial;
  }
  static getAnchor() {
    return this.assertInitialized(), this.instance.anchor;
  }
  static getThreadYield() {
    return this.assertInitialized(), this.instance.threadYield;
  }
  static getCollapseEmptyDivs() {
    return this.assertInitialized(), this.instance.collapseEmptyDivs;
  }
  static getKeepEmptyReserve() {
    return this.assertInitialized(), this.instance.keepEmptyReserve;
  }
  static getNavigationScope() {
    return this.assertInitialized(), this.instance.navigationScope;
  }
  static getIpEndpoint() {
    return this.assertInitialized(), this.instance.ipEndpoint;
  }
  static getTargeting() {
    return this.assertInitialized(), this.instance.targeting;
  }
  /**
   * Update page-level targeting at runtime (e.g. on SPA route changes).
   * Keys merge with the existing page targeting; keys not passed keep
   * their previous value.
   */
  static setPageTargeting(t) {
    this.assertInitialized(), this.instance.targeting = { ...this.instance.targeting, ...t }, typeof window < "u" && window.googletag && window.googletag.cmd.push(() => {
      window.googletag.setConfig({ targeting: t });
    });
  }
  static setPrivacy(t) {
    this.assertInitialized(), this.instance.privacy = t, typeof window < "u" && window.googletag && window.googletag.cmd.push(() => {
      window.googletag.pubads().setPrivacySettings(t);
    }), d(this, r, u).call(this);
  }
  /**
   * Call `fn` after every `init()` and `setPrivacy()`, so services that
   * depend on the endpoint or privacy flags can react at once.
   */
  static onChange(t) {
    p(this, a).add(t);
  }
  static getSlot(t) {
    return this.assertInitialized(), this.instance.slots[t];
  }
  static getSlotMapping(t) {
    const i = this.getSlot(t);
    if (!i)
      throw new Error(`Unknown ad slot: ${t}`);
    return i.mapping;
  }
  static getSlotSizing(t) {
    const i = this.getSlot(t);
    if (!i)
      throw new Error(`Unknown ad slot: ${t}`);
    return i.sizing;
  }
  static getSlotPosition(t) {
    return this.getSlot(t)?.position || "top";
  }
  static buildAdUnit(t) {
    this.assertInitialized();
    const i = this.instance.sitePrefix, l = {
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
      interstitial: "is-i"
    }[t];
    return l ? `${i}-${l}` : `${i}-${t}`;
  }
  static registerSlot(t, i) {
    this.assertInitialized(), this.instance.slots[t] = i;
  }
  static reset() {
    this.instance = null, this.pendingReady = null, this.readyPromise = s.createReadyPromise();
  }
  static assertInitialized() {
    if (!this.instance)
      throw new Error(
        "DreamsAdConfig not initialized. Call DreamsAdConfig.init() first."
      );
  }
};
r = new WeakSet(), y = function(t) {
  if (t === !0 || t === !1) {
    n.configure({
      enabled: t,
      verbose: t
    });
    return;
  }
  if (b) {
    n.configure({ enabled: !0, verbose: !0 });
    return;
  }
}, a = new WeakMap(), u = function() {
  for (const t of p(this, a))
    try {
      t();
    } catch (i) {
      n.error("config listener failed", i);
    }
}, g(s, r), s.instance = null, s.readyResolve = null, s.readyPromise = s.createReadyPromise(), s.pendingReady = null, g(s, a, /* @__PURE__ */ new Set());
let z = s;
export {
  v as DEFAULT_SLOTS,
  z as DreamsAdConfig
};
