import { DreamsAdConfig } from "../config";
import { Logger } from "../logging";

const TIMEOUT_MS = 300;
const PAYLOAD = /^[A-Za-z0-9_-]{67,124}$/;
const RESTRICTING = [
  "restrictDataProcessing",
  "childDirectedTreatment",
  "underAgeOfConsent",
  "nonPersonalizedAds",
  "limitedAds",
] as const;

/**
 * Passes the visitor's encrypted IP to Google (publisher-provided IP,
 * "Method 2") before the pageview's first ad request.
 *
 * With `ipEndpoint` set, the first `run()` of a pageview starts one request
 * to the endpoint, capped at 300 ms per pageview. Its payload goes to
 * `googletag.setConfig({ ipAddress })`, or `ipAddress: null` when there is
 * none, and only then do the queued callbacks run. Google applies the value
 * only to ad requests made after the call. The payload is never kept past
 * the pageview: `reset()` on navigation aborts the request in flight, and
 * callbacks still waiting on it move to the next pageview's request, so a
 * callback queued before a navigation can wait up to 300 ms for each.
 *
 * No request is made while a privacy flag in `DreamsAdConfig` restricts
 * processing (`restrictDataProcessing`, `childDirectedTreatment`,
 * `underAgeOfConsent`, `nonPersonalizedAds`, `limitedAds`). Turning one on
 * with `setPrivacy()`, or unsetting the endpoint, aborts the request and
 * clears an IP already sent. Consent held only in a CMP is not seen.
 * `DreamsAdConfig.init()` must run before the first slot mounts; a slot that
 * mounts earlier requests without the IP.
 */
export class IpAddressService {
  static #pending: Promise<void> | null = null;
  static #settled = false;
  static #controller: AbortController | null = null;
  static #waiting: Array<() => void> = [];
  static #generation = 0;
  static #sent = false;
  static #listening = false;

  /**
   * Run `fn` now when no endpoint is configured; otherwise once the current
   * pageview's IP has been set or skipped, in the order `run()` was called.
   * Never throws or rejects.
   */
  static run(fn: () => void): void {
    this.#listen();
    const endpoint = this.#endpoint();
    if (!endpoint) {
      this.#clear();
      fn();
      return;
    }
    this.#waiting.push(fn);
    if (this.#settled) this.#flush();
    else this.#pending ??= this.#apply(endpoint, this.#generation);
  }

  /**
   * Start a new pageview; called on SPA navigation. Aborts the request in
   * flight, and callbacks still waiting move to a fresh request.
   */
  static reset(): void {
    this.#abort();
    const endpoint = this.#endpoint();
    if (!this.#waiting.length) return;
    if (endpoint) this.#pending = this.#apply(endpoint, this.#generation);
    else this.#flush();
  }

  static #listen(): void {
    if (this.#listening) return;
    this.#listening = true;
    DreamsAdConfig.onChange(() => {
      if (!this.#endpoint()) this.#clear();
    });
  }

  static #abort(): void {
    this.#generation++;
    this.#controller?.abort();
    this.#controller = null;
    this.#pending = null;
    this.#settled = false;
  }

  static #clear(): void {
    if (this.#pending || this.#settled) this.#abort();
    if (this.#sent) this.#set(null);
    this.#flush();
  }

  static #flush(): void {
    for (const fn of this.#waiting.splice(0)) {
      try {
        fn();
      } catch (e) {
        Logger.error("ad callback failed", e);
      }
    }
  }

  static #endpoint(): string | null {
    if (!DreamsAdConfig.isInitialized()) return null;
    const endpoint = DreamsAdConfig.getIpEndpoint();
    if (!endpoint) return null;
    const privacy = DreamsAdConfig.getPrivacy() as Record<string, unknown> | null;
    return RESTRICTING.some((flag) => privacy?.[flag]) ? null : endpoint;
  }

  static async #apply(endpoint: string, generation: number): Promise<void> {
    let ipAddress: string | null = null;
    try {
      ipAddress = await this.#fetch(endpoint);
    } catch (e) {
      Logger.error("ipAddress request failed", e);
    }
    if (generation !== this.#generation) return;
    this.#settled = true;
    this.#set(this.#endpoint() ? ipAddress : null);
    this.#flush();
  }

  static #set(ipAddress: string | null): void {
    try {
      window.googletag = window.googletag || ({ cmd: [] } as never);
      window.googletag.cmd.push(() => {
        try {
          window.googletag.setConfig({ ipAddress });
        } catch (e) {
          Logger.warn("setConfig({ ipAddress }) failed", e);
        }
      });
      this.#sent = ipAddress !== null;
    } catch (e) {
      Logger.warn("googletag.cmd.push failed", e);
    }
  }

  static async #fetch(endpoint: string): Promise<string | null> {
    if (typeof fetch !== "function" || typeof AbortController !== "function") {
      return null;
    }
    const controller = new AbortController();
    this.#controller = controller;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<null>((resolve) => {
      timer = setTimeout(() => {
        controller.abort();
        resolve(null);
      }, TIMEOUT_MS);
    });
    try {
      return await Promise.race([this.#request(endpoint, controller.signal), timeout]);
    } finally {
      clearTimeout(timer);
      if (this.#controller === controller) this.#controller = null;
    }
  }

  static async #request(endpoint: string, signal: AbortSignal): Promise<string | null> {
    try {
      const res = await fetch(endpoint, {
        mode: "same-origin",
        credentials: "same-origin",
        cache: "no-store",
        signal,
      });
      if (res.status !== 200) return null;
      const body: unknown = await res.json();
      const ip = (body as { ip?: unknown } | null)?.ip;
      return typeof ip === "string" && PAYLOAD.test(ip) ? ip : null;
    } catch {
      return null;
    }
  }
}
