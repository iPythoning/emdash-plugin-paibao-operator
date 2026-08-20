/**
 * Descriptor factory (runs in Vite at build time, side-effect-free).
 * Native format: `entrypoint` exports `createPlugin()` (runtime), `adminEntry`
 * exports the React admin `pages`. Imported in the site's astro.config.mjs.
 */
import type { PluginDescriptor } from "emdash";

const ID = "paibao-operator";
const VERSION = "0.2.0";

export interface PaibaoOperatorOptions {
  /** Override the central operator console URL (default: https://console.paibao.ai). */
  centralUrl?: string;
  /** Optional site slug fallback when plugin KV settings are not populated yet. */
  siteSlug?: string;
  /** Optional license fallback when plugin KV settings are not populated yet. */
  licenseKey?: string;
}

export function emdashPaibaoOperator(
  options: PaibaoOperatorOptions = {},
): PluginDescriptor<PaibaoOperatorOptions> {
  return {
    id: ID,
    version: VERSION,
    format: "native",
    entrypoint: "emdash-plugin-paibao-operator/plugin",
    adminEntry: "emdash-plugin-paibao-operator/admin",
    options,
    capabilities: ["network:fetch"],
    allowedHosts: ["console.paibao.ai", "operator.paibao.ai"],
    adminPages: [{ path: "/operator", label: "AI 运营官", icon: "sparkles" }],
  };
}

export default emdashPaibaoOperator;
