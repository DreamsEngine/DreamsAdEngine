import type { DreamsAdMapping } from "../dreamsAdEngine/types/interfaces";
import type { AdConfigInit, AnchorConfig, InterstitialConfig, LazyLoadConfig, NavigationScope, PrivacyConfig, SlotConfig } from "./config.types";
export declare class DreamsAdConfig {
    #private;
    private static instance;
    private static readyResolve;
    private static readyPromise;
    private static createReadyPromise;
    static init(config: AdConfigInit): void;
    /**
     * Open the GPT Console overlay for ad debugging. Safe to call even
     * when GPT hasn't fully booted — queued onto `googletag.cmd`.
     *
     * https://developers.google.com/publisher-tag/reference#googletag.openConsole
     */
    static openConsole(slotId?: string): void;
    private static pendingReady;
    /** Resolves when init() has been called. Immediate if already initialized. */
    static whenReady(timeout?: number): Promise<void>;
    static isInitialized(): boolean;
    static getNetworkId(): string;
    static getSitePrefix(): string;
    static getPubId(): string | undefined;
    static getBidTimeout(): number;
    /** @deprecated Use `getLazyLoad()` instead */
    static getDefaultLazyLoad(): LazyLoadConfig;
    static getLazyLoad(): LazyLoadConfig | false;
    static getCentering(): boolean;
    static getPrivacy(): PrivacyConfig | null;
    static getInterstitial(): InterstitialConfig | null;
    static getAnchor(): AnchorConfig | null;
    static getThreadYield(): boolean;
    static getCollapseEmptyDivs(): "DISABLED" | "AFTER_FETCH" | "BEFORE_FETCH";
    static getKeepEmptyReserve(): boolean;
    static getNavigationScope(): NavigationScope;
    static getIpEndpoint(): string | null;
    static getTargeting(): Record<string, string | string[]> | null;
    /**
     * Update page-level targeting at runtime (e.g. on SPA route changes).
     * Keys merge with the existing page targeting; keys not passed keep
     * their previous value.
     */
    static setPageTargeting(targeting: Record<string, string | string[]>): void;
    /**
     * Update privacy settings at runtime. Keys merge with the current ones,
     * as in GPT: keys not passed keep their value, `false` turns a flag off
     * and `null` clears `childDirectedTreatment` or `underAgeOfConsent`.
     */
    static setPrivacy(config: PrivacyConfig): void;
    /**
     * Call `fn` after every `init()` and `setPrivacy()`, so services that
     * depend on the endpoint or privacy flags can react at once.
     */
    static onChange(fn: () => void): void;
    static getSlot(slotName: string): SlotConfig | undefined;
    static getSlotMapping(slotName: string): DreamsAdMapping[];
    static getSlotSizing(slotName: string): number[][];
    static getSlotPosition(slotName: string): string;
    static buildAdUnit(slotName: string): string;
    static registerSlot(name: string, config: SlotConfig): void;
    static reset(): void;
    private static assertInitialized;
}
