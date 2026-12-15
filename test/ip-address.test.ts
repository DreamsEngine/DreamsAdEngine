import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DreamsAdConfig, type PrivacyConfig } from "../src/features/config";
import { IpAddressService } from "../src/features/ip-address";

const PAYLOAD = "A".repeat(43) + "b-_".repeat(10);
const calls: string[] = [];
const privacyCalls: unknown[] = [];

const init = (ipEndpoint?: string, privacy?: PrivacyConfig) =>
  DreamsAdConfig.init({ networkId: "1", sitePrefix: "s", ipEndpoint, privacy, force: true });

const respond = (status: number, body: unknown) =>
  vi.fn(async () => new Response(body === null ? null : JSON.stringify(body), { status }));

const settle = () => new Promise((r) => setTimeout(r, 0));

beforeEach(() => {
  window.googletag = {
    cmd: { push: (fn: () => void) => fn() },
    setConfig: (c: { ipAddress?: string | null }) =>
      calls.push(`setConfig:${c.ipAddress}`),
    pubads: () => ({ setPrivacySettings: (c: unknown) => privacyCalls.push(c) }),
  } as any;
  init();
  IpAddressService.run(() => {});
  calls.length = 0;
  privacyCalls.length = 0;
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  DreamsAdConfig.reset();
});

describe("IpAddressService", () => {
  it("runs at once and fetches nothing without an endpoint", () => {
    init();
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    IpAddressService.run(() => calls.push("display"));
    expect(calls).toEqual(["display"]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("sets the payload before the first ad request", async () => {
    init("/_aip");
    const fetchSpy = respond(200, { ip: PAYLOAD });
    vi.stubGlobal("fetch", fetchSpy);
    IpAddressService.run(() => calls.push("display"));
    expect(calls).toEqual([]);
    await settle();
    expect(calls).toEqual([`setConfig:${PAYLOAD}`, "display"]);
    expect(fetchSpy).toHaveBeenCalledWith(
      "/_aip",
      expect.objectContaining({ mode: "same-origin", credentials: "same-origin", cache: "no-store" }),
    );
  });

  it.each([
    ["a 204", 204, null],
    ["a 403 challenge", 403, { ip: PAYLOAD }],
    ["a short payload", 200, { ip: "abc" }],
    ["a payload over 124 chars", 200, { ip: "a".repeat(125) }],
    ["a payload with padding", 200, { ip: `${PAYLOAD.slice(1)}=` }],
    ["a missing ip", 200, { address: PAYLOAD }],
  ])("clears the IP on %s", async (_name, status, body) => {
    init("/_aip");
    vi.stubGlobal("fetch", respond(status, body));
    IpAddressService.run(() => calls.push("display"));
    await settle();
    expect(calls).toEqual(["setConfig:null", "display"]);
  });

  it("clears the IP on a non-JSON body or a network error", async () => {
    init("/_aip");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>", { status: 200 })));
    IpAddressService.run(() => calls.push("display"));
    await settle();
    IpAddressService.reset();
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("offline"); }));
    IpAddressService.run(() => calls.push("display"));
    await settle();
    expect(calls).toEqual(["setConfig:null", "display", "setConfig:null", "display"]);
  });

  it("gives up after 300 ms", async () => {
    vi.useFakeTimers();
    init("/_aip");
    vi.stubGlobal(
      "fetch",
      vi.fn(
        (_url: string, { signal }: RequestInit) =>
          new Promise((_resolve, reject) =>
            signal?.addEventListener("abort", () => reject(new DOMException("", "AbortError"))),
          ),
      ),
    );
    IpAddressService.run(() => calls.push("display"));
    await vi.advanceTimersByTimeAsync(299);
    expect(calls).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(calls).toEqual(["setConfig:null", "display"]);
  });

  it("fetches once per pageview and again after navigation", async () => {
    init("/_aip");
    const fetchSpy = respond(200, { ip: PAYLOAD });
    vi.stubGlobal("fetch", fetchSpy);
    IpAddressService.run(() => calls.push("slot-1"));
    IpAddressService.run(() => calls.push("slot-2"));
    await settle();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    IpAddressService.reset();
    IpAddressService.run(() => calls.push("slot-3"));
    await settle();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(calls).toEqual([
      `setConfig:${PAYLOAD}`, "slot-1", "slot-2", `setConfig:${PAYLOAD}`, "slot-3",
    ]);
  });

  it("drops the old pageview's answer and moves its waiting callbacks to the new pageview", async () => {
    init("/_aip");
    const signals: AbortSignal[] = [];
    const fetchSpy = vi.fn((_url: string, { signal }: RequestInit) => {
      signals.push(signal as AbortSignal);
      if (signals.length === 1) {
        return new Promise<Response>((_resolve, reject) =>
          signal?.addEventListener("abort", () => reject(new DOMException("", "AbortError"))),
        );
      }
      return Promise.resolve(new Response(JSON.stringify({ ip: PAYLOAD })));
    });
    vi.stubGlobal("fetch", fetchSpy);
    IpAddressService.run(() => calls.push("old-slot"));
    IpAddressService.reset();
    expect(signals[0].aborted).toBe(true);
    IpAddressService.run(() => calls.push("new-slot"));
    await settle();
    await settle();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(calls).toEqual([`setConfig:${PAYLOAD}`, "old-slot", "new-slot"]);
  });

  it.each(["restrictDataProcessing", "childDirectedTreatment", "underAgeOfConsent"])(
    "makes no request while %s is on",
    (flag) => {
      init("/_aip", { [flag]: true });
      const fetchSpy = vi.fn();
      vi.stubGlobal("fetch", fetchSpy);
      IpAddressService.run(() => calls.push("display"));
      expect(calls).toEqual(["display"]);
      expect(fetchSpy).not.toHaveBeenCalled();
    },
  );

  it("clears a sent IP once the endpoint is unset or privacy restricts it", async () => {
    init("/_aip");
    vi.stubGlobal("fetch", respond(200, { ip: PAYLOAD }));
    IpAddressService.run(() => calls.push("page-1"));
    await settle();
    IpAddressService.reset();
    DreamsAdConfig.setPrivacy({ restrictDataProcessing: true });
    IpAddressService.run(() => calls.push("page-2"));
    IpAddressService.run(() => calls.push("page-2b"));
    expect(calls).toEqual([`setConfig:${PAYLOAD}`, "page-1", "setConfig:null", "page-2", "page-2b"]);
  });

  it("sends null when privacy turns restrictive while the request is in flight", async () => {
    init("/_aip");
    vi.stubGlobal("fetch", respond(200, { ip: PAYLOAD }));
    IpAddressService.run(() => calls.push("slot-1"));
    DreamsAdConfig.setPrivacy({ restrictDataProcessing: true });
    IpAddressService.run(() => calls.push("slot-2"));
    await settle();
    expect(calls).toEqual(["slot-1", "slot-2"]);
  });

  it("clears a sent IP the moment privacy turns restrictive, and fetches again once it lifts", async () => {
    init("/_aip");
    const fetchSpy = respond(200, { ip: PAYLOAD });
    vi.stubGlobal("fetch", fetchSpy);
    IpAddressService.run(() => calls.push("slot-1"));
    await settle();
    DreamsAdConfig.setPrivacy({ restrictDataProcessing: true });
    expect(calls).toEqual([`setConfig:${PAYLOAD}`, "slot-1", "setConfig:null"]);
    DreamsAdConfig.setPrivacy({ restrictDataProcessing: false });
    IpAddressService.run(() => calls.push("slot-2"));
    await settle();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(calls.slice(3)).toEqual([`setConfig:${PAYLOAD}`, "slot-2"]);
  });

  it("clears a sent IP when a re-init drops the endpoint", async () => {
    init("/_aip");
    vi.stubGlobal("fetch", respond(200, { ip: PAYLOAD }));
    IpAddressService.run(() => {});
    await settle();
    init();
    expect(calls).toEqual([`setConfig:${PAYLOAD}`, "setConfig:null"]);
  });

  it("holds the 300 ms cap when fetch ignores the abort signal", async () => {
    vi.useFakeTimers();
    init("/_aip");
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    IpAddressService.run(() => calls.push("display"));
    await vi.advanceTimersByTimeAsync(300);
    expect(calls).toEqual(["setConfig:null", "display"]);
  });

  it.each(["nonPersonalizedAds", "limitedAds"])("makes no request while %s is on", (flag) => {
    init("/_aip", { [flag]: true });
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    IpAddressService.run(() => calls.push("display"));
    expect(calls).toEqual(["display"]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("keeps flags a partial setPrivacy() leaves out, and lifts them on false or null", async () => {
    init("/_aip", { childDirectedTreatment: true });
    const fetchSpy = respond(200, { ip: PAYLOAD });
    vi.stubGlobal("fetch", fetchSpy);
    DreamsAdConfig.setPrivacy({ restrictDataProcessing: false });
    IpAddressService.run(() => calls.push("slot-1"));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(DreamsAdConfig.getPrivacy()).toEqual({
      childDirectedTreatment: true,
      restrictDataProcessing: false,
    });
    DreamsAdConfig.setPrivacy({ childDirectedTreatment: null, limitedAds: undefined });
    expect(privacyCalls.at(-1)).toStrictEqual({ childDirectedTreatment: null });
    expect(DreamsAdConfig.getPrivacy()).toStrictEqual({
      childDirectedTreatment: null,
      restrictDataProcessing: false,
    });
    IpAddressService.run(() => calls.push("slot-2"));
    await settle();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("carries privacy across a forced re-init and sends new keys to GPT", () => {
    init("/_aip", { underAgeOfConsent: true });
    privacyCalls.length = 0;
    init("/_aip");
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    IpAddressService.run(() => calls.push("display"));
    expect(fetchSpy).not.toHaveBeenCalled();
    init("/_aip", { underAgeOfConsent: false });
    expect(privacyCalls).toEqual([{ underAgeOfConsent: false }]);
  });

  it("still runs callbacks when googletag.cmd.push throws", async () => {
    init("/_aip");
    vi.stubGlobal("fetch", respond(200, { ip: PAYLOAD }));
    window.googletag = { cmd: { push: () => { throw new Error("broken gpt"); } } } as any;
    IpAddressService.run(() => calls.push("display"));
    await settle();
    expect(calls).toEqual(["display"]);
  });

  it("never throws when a callback fails", async () => {
    init("/_aip");
    vi.stubGlobal("fetch", respond(200, { ip: PAYLOAD }));
    IpAddressService.run(() => { throw new Error("boom"); });
    IpAddressService.run(() => calls.push("display"));
    await settle();
    expect(calls).toEqual([`setConfig:${PAYLOAD}`, "display"]);
  });
});
