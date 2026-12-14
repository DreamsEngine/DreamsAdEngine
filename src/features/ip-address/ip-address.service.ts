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
 * the pageview: `reset()` on navigation makes the next `run()` fetch again.
 */
export class IpAddressService {
  static #pending: Promise<void> | null = null;

  /**
   * Run `fn` now when no endpoint is configured; otherwise once the current
   * pageview's IP has been set or skipped. Never throws or rejects.
   */
  static run(fn: () => void): void {
    const endpoint = DreamsAdConfig.isInitialized()
      ? DreamsAdConfig.getIpEndpoint()
      : null;
    if (!endpoint) {
      fn();
      return;
    }
    this.#pending ??= this.#apply(endpoint);
    this.#pending.then(fn).catch((e) => Logger.warn("ad callback failed", e));
  }

  /** Forget the current pageview's request; called on SPA navigation. */
  static reset(): void {
    this.#pending = null;
  }

  static async #apply(endpoint: string): Promise<void> {
    const ipAddress = await this.#fetch(endpoint);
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
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(endpoint, {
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
    }
  }
}
