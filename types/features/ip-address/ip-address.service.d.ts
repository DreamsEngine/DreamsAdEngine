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
export declare class IpAddressService {
    #private;
    /**
     * Run `fn` now when no endpoint is configured; otherwise once the current
     * pageview's IP has been set or skipped, in the order `run()` was called.
     * Never throws or rejects.
     */
    static run(fn: () => void): void;
    /**
     * Start a new pageview; called on SPA navigation. Aborts the request in
     * flight, and callbacks still waiting move to a fresh request.
     */
    static reset(): void;
}
