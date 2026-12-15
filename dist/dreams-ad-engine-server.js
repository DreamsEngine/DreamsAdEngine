var f = (e) => {
  throw TypeError(e);
};
var w = (e, i, t) => i.has(e) || f("Cannot " + t);
var p = (e, i, t) => (w(e, i, "read from private field"), t ? t.call(e) : i.get(e)), g = (e, i, t) => i.has(e) ? f("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(e) : i.set(e, t);
var l = (e, i, t) => (w(e, i, "access private method"), t);
const z = {
  enabled: "auto",
  prefix: "[DreamsAdEngine]",
  verbose: !1
}, c = class c {
  /**
   * Configure the logger
   */
  static configure(i) {
    this.config = { ...z, ...i };
  }
  /**
   * Log info message
   */
  static log(i, ...t) {
    this.shouldLog() && console.log(`${this.config.prefix} ${i}`, ...t);
  }
  /**
   * Log warning message
   */
  static warn(i, ...t) {
    this.shouldLog() && console.warn(`${this.config.prefix} ${i}`, ...t);
  }
  /**
   * Log error message (always logs in production, but less verbose)
   */
  static error(i, ...t) {
    this.isProduction() ? console.error(`${this.config.prefix} Error: ${i}`) : console.error(`${this.config.prefix} ${i}`, ...t);
  }
  /**
   * Log verbose/debug message (only when verbose is enabled or runtime forced)
   */
  static debug(i, ...t) {
    this.shouldLog() && (!this.config.verbose && !this.isRuntimeForced() || console.debug(`${this.config.prefix} ${i}`, ...t));
  }
  /**
   * Log a table (useful for metrics)
   */
  static table(i) {
    this.shouldLog() && console.table(i);
  }
  /**
   * Group logs together
   */
  static group(i) {
    this.shouldLog() && console.group(`${this.config.prefix} ${i}`);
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
  static time(i) {
    this.shouldLog() && console.time(`${this.config.prefix} ${i}`);
  }
  /**
   * End timing
   */
  static timeEnd(i) {
    this.shouldLog() && console.timeEnd(`${this.config.prefix} ${i}`);
  }
  /**
   * Dispatch a structured `ad:error` CustomEvent on the host element and
   * mirror it to `window.dataLayer` for GTM consumers. Also logs the error
   * via Logger.error so it surfaces in console regardless of debug mode.
   *
   * Consumers wire vendor-specific tracking (Sentry, Datadog, etc.) by
   * listening for `ad:error` — the library stays vendor-agnostic.
   */
  static dispatchAdError(i, t) {
    i.dispatchEvent(
      new CustomEvent("ad:error", {
        bubbles: !0,
        composed: !0,
        detail: t
      })
    ), typeof window < "u" && (window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "dreams_ad_error",
      phase: t.phase,
      slotId: t.slotId,
      adUnit: t.adUnit,
      error_message: t.error instanceof Error ? t.error.message : String(t.error)
    })), c.error(
      `[${t.phase}] ${t.slotId || t.adUnit}: ${t.error instanceof Error ? t.error.message : String(t.error)}`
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
    const i = window.location.hostname;
    return i !== "localhost" && !i.includes(".local") && !i.includes("127.0.0.1") && !i.includes("192.168.") && !i.includes("0.0.0.0");
  }
};
c.config = z;
let a = c;
const m = {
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
}, b = {
  fetchMarginPercent: 500,
  renderMarginPercent: 200,
  mobileScaling: 2
}, I = (() => {
  if (typeof window > "u") return !1;
  try {
    return new URLSearchParams(window.location.search).get("dae-debug") === "1";
  } catch {
    return !1;
  }
})();
var r, v, h, d, u;
const s = class s {
  static createReadyPromise() {
    return new Promise((i) => {
      s.readyResolve = i;
    });
  }
  static init(i) {
    var o;
    if (l(o = s, r, v).call(o, i.debug), this.instance && !i.force) {
      a.warn(
        "Already initialized. Use { force: true } to override."
      );
      return;
    }
    const t = this.instance !== null;
    let n = !1;
    i.lazyLoad !== void 0 ? n = i.lazyLoad : i.defaultLazyLoad && (n = i.defaultLazyLoad), this.instance = {
      networkId: i.networkId,
      sitePrefix: i.sitePrefix,
      pubId: i.pubId || "",
      bidTimeout: i.bidTimeout || 2e3,
      lazyLoad: n,
      centering: i.centering ?? !1,
      slots: {
        ...m,
        ...i.slots
      },
      privacy: this.instance?.privacy ?? null,
      interstitial: i.interstitial || null,
      anchor: i.anchor || null,
      threadYield: i.threadYield ?? !1,
      collapseEmptyDivs: i.collapseEmptyDivs ?? "DISABLED",
      keepEmptyReserve: i.keepEmptyReserve ?? !1,
      navigationScope: i.navigationScope ?? "href",
      ipEndpoint: i.ipEndpoint || null,
      targeting: i.targeting || null
    }, i.privacy && l(this, r, h).call(this, i.privacy, t), this.readyResolve && (this.readyResolve(), this.readyResolve = null), l(this, r, u).call(this);
  }
  /**
   * Open the GPT Console overlay for ad debugging. Safe to call even
   * when GPT hasn't fully booted — queued onto `googletag.cmd`.
   *
   * https://developers.google.com/publisher-tag/reference#googletag.openConsole
   */
  static openConsole(i) {
    if (typeof window > "u" || !window.googletag) {
      a.warn("openConsole called but googletag is not available");
      return;
    }
    const t = window.googletag;
    window.googletag.cmd.push(() => {
      try {
        typeof t.openConsole == "function" ? t.openConsole(i) : a.warn("googletag.openConsole is not available in this build");
      } catch (n) {
        a.error("openConsole failed", n);
      }
    });
  }
  /** Resolves when init() has been called. Immediate if already initialized. */
  static whenReady(i = 5e3) {
    if (this.instance) return Promise.resolve();
    if (this.pendingReady) return this.pendingReady;
    let t;
    return this.pendingReady = Promise.race([
      this.readyPromise,
      new Promise((n, o) => {
        t = setTimeout(
          () => o(
            new Error(
              "[DreamsAdConfig] init() not called within timeout. Ensure DreamsAdConfig.init() runs before <dreams-ad-engine> elements mount."
            )
          ),
          i
        );
      })
    ]).finally(() => {
      clearTimeout(t), this.pendingReady = null;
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
    return this.assertInitialized(), this.instance.lazyLoad || b;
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
  static setPageTargeting(i) {
    this.assertInitialized(), this.instance.targeting = { ...this.instance.targeting, ...i }, typeof window < "u" && window.googletag && window.googletag.cmd.push(() => {
      window.googletag.setConfig({ targeting: i });
    });
  }
  /**
   * Update privacy settings at runtime. Keys merge with the current ones,
   * as in GPT: keys not passed keep their value, `false` turns a flag off
   * and `null` clears `childDirectedTreatment` or `underAgeOfConsent`.
   */
  static setPrivacy(i) {
    this.assertInitialized(), l(this, r, h).call(this, i, !0), l(this, r, u).call(this);
  }
  /**
   * Call `fn` after every `init()` and `setPrivacy()`, so services that
   * depend on the endpoint or privacy flags can react at once.
   */
  static onChange(i) {
    p(this, d).add(i);
  }
  static getSlot(i) {
    return this.assertInitialized(), this.instance.slots[i];
  }
  static getSlotMapping(i) {
    const t = this.getSlot(i);
    if (!t)
      throw new Error(`Unknown ad slot: ${i}`);
    return t.mapping;
  }
  static getSlotSizing(i) {
    const t = this.getSlot(i);
    if (!t)
      throw new Error(`Unknown ad slot: ${i}`);
    return t.sizing;
  }
  static getSlotPosition(i) {
    return this.getSlot(i)?.position || "top";
  }
  static buildAdUnit(i) {
    this.assertInitialized();
    const t = this.instance.sitePrefix, o = {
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
    }[i];
    return o ? `${t}-${o}` : `${t}-${i}`;
  }
  static registerSlot(i, t) {
    this.assertInitialized(), this.instance.slots[i] = t;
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
r = new WeakSet(), v = function(i) {
  if (i === !0 || i === !1) {
    a.configure({
      enabled: i,
      verbose: i
    });
    return;
  }
  if (I) {
    a.configure({ enabled: !0, verbose: !0 });
    return;
  }
}, h = function(i, t) {
  const n = Object.fromEntries(
    Object.entries(i).filter(([, o]) => o !== void 0)
  );
  this.instance.privacy = { ...this.instance.privacy, ...n }, t && typeof window < "u" && window.googletag && window.googletag.cmd.push(() => {
    window.googletag.pubads().setPrivacySettings(n);
  });
}, d = new WeakMap(), u = function() {
  for (const i of p(this, d))
    try {
      i();
    } catch (t) {
      a.error("config listener failed", t);
    }
}, g(s, r), s.instance = null, s.readyResolve = null, s.readyPromise = s.createReadyPromise(), s.pendingReady = null, g(s, d, /* @__PURE__ */ new Set());
let y = s;
export {
  m as DEFAULT_SLOTS,
  y as DreamsAdConfig
};
