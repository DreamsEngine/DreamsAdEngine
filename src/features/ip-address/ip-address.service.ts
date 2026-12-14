import { DreamsAdConfig } from "../config";
import { Logger } from "../logging";

const TIMEOUT_MS = 300;
const PAYLOAD = /^[A-Za-z0-9_-]{67,124}$/;

/**
 * Passes the visitor's encrypted IP to Google (publisher-provided IP,
 * "Method 2") before the pageview's first ad request.
 *
 * With `ipEndpoint` set, the first `run()` of a pageview starts one request
 * to the endpoint, capped at 300 ms. Its payload goes to
 * `googletag.setConfig({ ipAddress })`, or `ipAddress: null` when there is
 * none, and only then do the queued callbacks run. Google applies the value
 * only to ad requests made after the call. The payload is never kept past
 * the pageview: `reset()` on navigation aborts the request in flight, and
 * callbacks still waiting on it move to the next pageview's request.
 *
 * No request is made while a privacy flag restricts processing
 * (`restrictDataProcessing`, `childDirectedTreatment`, `underAgeOfConsent`).
 * `DreamsAdConfig.init()` must run before the first slot mounts; a slot that
 * mounts earlier requests without the IP.
 */
export class IpAddressService {
  static #pending: Promise<void> | null = null;
  static #controller: AbortController | null = null;
  static #generation = 0;
  static #sent = false;

  /**
   * Run `fn` now when no endpoint is configured; otherwise once the current
   * pageview's IP has been set or skipped. Never throws or rejects.
   */
  static run(fn: () => void): void {
    const endpoint = this.#endpoint();
    if (!endpoint) {
      if (this.#sent) this.#set(null);
      fn();
      return;
    }
    const generation = this.#generation;
    this.#pending ??= this.#apply(endpoint, generation);
    this.#pending.then(() => {
      if (generation !== this.#generation) {
        this.run(fn);
        return;
      }
      try {
        fn();
      } catch (e) {
        Logger.error("ad callback failed", e);
      }
    });
  }

  /** Start a new pageview: abort the request in flight; called on SPA navigation. */
  static reset(): void {
    this.#generation++;
    this.#controller?.abort();
    this.#controller = null;
    this.#pending = null;
  }

  static #endpoint(): string | null {
    if (!DreamsAdConfig.isInitialized()) return null;
    const endpoint = DreamsAdConfig.getIpEndpoint();
    if (!endpoint) return null;
    const privacy = DreamsAdConfig.getPrivacy();
    const restricted =
      privacy?.restrictDataProcessing ||
      privacy?.childDirectedTreatment ||
      privacy?.underAgeOfConsent;
    return restricted ? null : endpoint;
  }

  static async #apply(endpoint: string, generation: number): Promise<void> {
    try {
      const ipAddress = await this.#fetch(endpoint);
      if (generation === this.#generation) this.#set(ipAddress);
    } catch (e) {
      Logger.error("ipAddress setup failed", e);
    }
  }

  static #set(ipAddress: string | null): void {
    this.#sent = ipAddress !== null;
    window.googletag = window.googletag || ({ cmd: [] } as never);
    window.googletag.cmd.push(() => {
      try {
        window.googletag.setConfig({ ipAddress });
      } catch (e) {
        Logger.warn("setConfig({ ipAddress }) failed", e);
      }
    });
  }

  static async #fetch(endpoint: string): Promise<string | null> {
    if (typeof fetch !== "function" || typeof AbortController !== "function") {
      return null;
    }
    const controller = new AbortController();
    this.#controller = controller;
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(endpoint, {
        mode: "same-origin",
        credentials: "same-origin",
        cache: "no-store",
        signal: controller.signal,
      });
      if (res.status !== 200) return null;
      const body: unknown = await res.json();
      const ip = (body as { ip?: unknown } | null)?.ip;
      return typeof ip === "string" && PAYLOAD.test(ip) ? ip : null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      if (this.#controller === controller) this.#controller = null;
    }
  }
}
