import { describe, expect, it, vi } from "vitest";
import { DreamsAdConfig } from "../src/features/config";
import "../src/features/dreamsAdEngine/components/ad.component";

const calls: string[] = [];
const stub = (): any =>
  new Proxy(() => stub(), {
    get: (_target, key) => (key === "then" ? undefined : stub()),
  });

const queue: Array<() => void> = [];
window.googletag = { cmd: queue } as any;

const loadGpt = () => {
  Object.assign(window.googletag, {
    cmd: { push: (fn: () => void) => fn() },
    pubads: () => stub(),
    defineSlot: () => stub(),
    defineOutOfPageSlot: () => {
      calls.push("out-of-page");
      return { addService: () => {} };
    },
    destroySlots: () => {},
    display: () => calls.push("display"),
    enableServices: () => {},
    setConfig: (c: Record<string, unknown>) => {
      if ("ipAddress" in c) calls.push("ipAddress");
    },
    sizeMapping: () => stub(),
    enums: { OutOfPageFormat: { INTERSTITIAL: Symbol("I") } },
  });
  for (const fn of queue.splice(0)) fn();
};

describe("ipEndpoint before gpt.js loads", () => {
  it("keeps the out-of-page slot ahead of the first display", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ ip: "y".repeat(90) }))));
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
    await new Promise((r) => setTimeout(r, 30));
    loadGpt();
    await vi.waitFor(() => expect(calls).toContain("display"));
    expect(calls.slice(0, 3)).toEqual(["ipAddress", "out-of-page", "display"]);
  });
});
