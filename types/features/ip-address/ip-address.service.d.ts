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
export declare class IpAddressService {
    #private;
    /**
     * Run `fn` now when no endpoint is configured; otherwise once the current
     * pageview's IP has been set or skipped. Never throws or rejects.
     */
    static run(fn: () => void): void;
    /** Forget the current pageview's request; called on SPA navigation. */
    static reset(): void;
}
