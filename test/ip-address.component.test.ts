import { describe, expect, it, vi } from "vitest";
import { DreamsAdConfig } from "../src/features/config";
import "../src/features/dreamsAdEngine/components/ad.component";

const PAYLOAD = "x".repeat(80);
const calls: string[] = [];

const stub = (): any =>
  new Proxy(() => stub(), {
    get: (_target, key) => (key === "then" ? undefined : stub()),
  });

window.googletag = {
  cmd: { push: (fn: () => void) => fn() },
  pubads: () => stub(),
  defineSlot: () => stub(),
  defineOutOfPageSlot: () => {
    calls.push("out-of-page");
    return { addService: () => {} };
  },
  destroySlots: () => {},
  display: () => calls.push("display"),
  enableServices: () => calls.push("enableServices"),
  setConfig: (c: Record<string, unknown>) => {
    if ("ipAddress" in c) calls.push(`ipAddress:${c.ipAddress}`);
  },
  sizeMapping: () => stub(),
  enums: { OutOfPageFormat: { INTERSTITIAL: Symbol("I") } },
} as any;

describe("ipEndpoint", () => {
  it("sets the IP before any slot is displayed, and fetches again per pageview", async () => {
    const fetchSpy = vi.fn(async () => {
      await new Promise((r) => setTimeout(r, 30));
      return new Response(JSON.stringify({ ip: PAYLOAD }));
    });
    vi.stubGlobal("fetch", fetchSpy);
    DreamsAdConfig.init({
      networkId: "123",
      sitePrefix: "site",
      interstitial: { enabled: true },
      ipEndpoint: "/_aip",
    });

    const el = document.createElement("dreams-ad-engine");
    el.setAttribute("network-id", "123");
    el.setAttribute("ad-unit", "site-home");
    document.body.appendChild(el);
    await vi.waitFor(() => expect(calls).toContain("display"));

    const ip = calls.indexOf(`ipAddress:${PAYLOAD}`);
    expect(ip).toBeGreaterThan(-1);
    expect(ip).toBeLessThan(calls.indexOf("out-of-page"));
    expect(ip).toBeLessThan(calls.indexOf("display"));
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    calls.length = 0;
    history.pushState({}, "", "/page-2");
    document.body.appendChild(document.createElement("dreams-ad-engine"));
    await vi.waitFor(() => expect(calls).toContain("out-of-page"));
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    const second = calls.indexOf(`ipAddress:${PAYLOAD}`);
    expect(second).toBeGreaterThan(-1);
    expect(second).toBeLessThan(calls.indexOf("out-of-page"));
  });
});
