import { PluginDescriptor } from "emdash";

//#region src/index.d.ts
interface PaibaoOperatorOptions {
  /** Override the central operator console URL (default: https://console.paibao.ai). */
  centralUrl?: string;
  /** Optional site slug fallback when plugin KV settings are not populated yet. */
  siteSlug?: string;
  /** Optional license fallback when plugin KV settings are not populated yet. */
  licenseKey?: string;
}
declare function emdashPaibaoOperator(options?: PaibaoOperatorOptions): PluginDescriptor<PaibaoOperatorOptions>;
//#endregion
export { PaibaoOperatorOptions, emdashPaibaoOperator as default, emdashPaibaoOperator };