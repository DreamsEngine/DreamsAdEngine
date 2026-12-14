import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DreamsAdConfig } from "../src/features/config";
import { IpAddressService } from "../src/features/ip-address";

const PAYLOAD = "A".repeat(43) + "b-_".repeat(10);
const calls: string[] = [];

const init = (ipEndpoint?: string) =>
  DreamsAdConfig.init({ networkId: "1", sitePrefix: "s", ipEndpoint, force: true });

const respond = (status: number, body: unknown) =>
  vi.fn(async () => new Response(body === null ? null : JSON.stringify(body), { status }));

const settle = () => new Promise((r) => setTimeout(r, 0));

beforeEach(() => {
  calls.length = 0;
  IpAddressService.reset();
  window.googletag = {
    cmd: { push: (fn: () => void) => fn() },
    setConfig: (c: { ipAddress?: string | null }) =>
      calls.push(`setConfig:${c.ipAddress}`),
  } as any;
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
      expect.objectContaining({ credentials: "same-origin", cache: "no-store" }),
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

  it("never throws when a callback fails", async () => {
    init("/_aip");
    vi.stubGlobal("fetch", respond(200, { ip: PAYLOAD }));
    IpAddressService.run(() => { throw new Error("boom"); });
    IpAddressService.run(() => calls.push("display"));
    await settle();
    expect(calls).toEqual([`setConfig:${PAYLOAD}`, "display"]);
  });
});
