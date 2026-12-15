import { describe, expect, it, vi } from "vitest";
import { DreamsAdConfig } from "../src/features/config";
import "../src/features/dreamsAdEngine/components/ad.component";

const calls: string[] = [];
const stub = (): any =>
  new Proxy(() => stub(), {
    get: (_target, key) => (key === "then" ? undefined : stub()),
  });

window.googletag = {
  cmd: { push: (fn: () => void) => fn() },
  pubads: () => stub(),
  defineSlot: () => stub(),
  defineOutOfPageSlot: () => null,
  destroySlots: () => {},
  display: (id: string) => calls.push(`display:${id}`),
  enableServices: () => {},
  setConfig: () => {},
  sizeMapping: () => stub(),
  enums: { OutOfPageFormat: {} },
} as any;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("ipEndpoint and slot layout", () => {
  it("reserves the slot at once and skips slots removed while waiting", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => {
      await sleep(60);
      return new Response(JSON.stringify({ ip: "z".repeat(90) }));
    }));
    DreamsAdConfig.init({ networkId: "123", sitePrefix: "site", ipEndpoint: "/_aip" });

    const kept = document.createElement("dreams-ad-engine");
    kept.setAttribute("network-id", "123");
    kept.setAttribute("ad-unit", "site-kept");
    (kept as any).divId = "kept";
    const removed = document.createElement("dreams-ad-engine");
    removed.setAttribute("network-id", "123");
    removed.setAttribute("ad-unit", "site-removed");
    (removed as any).divId = "removed";
    const errors: unknown[] = [];
    removed.addEventListener("ad:error", (e) => errors.push(e));
    document.body.append(kept, removed);

    await sleep(20);
    expect(kept.querySelector("#kept")).not.toBeNull();
    expect(calls).toEqual([]);
    removed.remove();

    await vi.waitFor(() => expect(calls).toContain("display:kept"));
    await sleep(20);
    expect(calls).toEqual(["display:kept"]);
    expect(errors).toEqual([]);
  });
});
