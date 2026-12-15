import { describe, expect, it, vi } from "vitest";
import { DreamsAdConfig } from "../src/features/config";
import "../src/features/dreamsAdEngine/components/ad.component";

const stub = (): any =>
  new Proxy(() => stub(), {
    get: (_target, key) => (key === "then" ? undefined : stub()),
  });

const INTERSTITIAL = Symbol("INTERSTITIAL");
const defineOutOfPageSlot = vi.fn(() => ({ addService: () => {} }));
const destroySlots = vi.fn();

window.googletag = {
  cmd: { push: (fn: () => void) => fn() },
  pubads: () => stub(),
  defineSlot: () => stub(),
  defineOutOfPageSlot,
  destroySlots,
  display: () => {},
  enableServices: () => {},
  setConfig: () => {},
  sizeMapping: () => stub(),
  enums: {
    OutOfPageFormat: {
      INTERSTITIAL,
      TOP_ANCHOR: Symbol("TOP_ANCHOR"),
      BOTTOM_ANCHOR: Symbol("BOTTOM_ANCHOR"),
    },
  },
} as any;

describe("out-of-page slots", () => {
  it("registers again after SPA navigation tears slots down", () => {
    DreamsAdConfig.init({
      networkId: "123",
      sitePrefix: "site",
      interstitial: { enabled: true },
    });

    document.body.appendChild(document.createElement("dreams-ad-engine"));
    document.body.appendChild(document.createElement("dreams-ad-engine"));
    expect(defineOutOfPageSlot).toHaveBeenCalledTimes(1);

    history.pushState({}, "", "/page-2");
    expect(destroySlots).toHaveBeenCalled();

    document.body.appendChild(document.createElement("dreams-ad-engine"));
    expect(defineOutOfPageSlot).toHaveBeenCalledTimes(2);
    expect(defineOutOfPageSlot).toHaveBeenLastCalledWith(
      "/123/site-is-i",
      INTERSTITIAL,
    );
  });
});
