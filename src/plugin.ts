/**
 * Runtime plugin definition (native, runs in-process on the deployed worker).
 * Exposes one route, `embed`, that exchanges the site's license key for a
 * short-lived embed token at the central operator console and returns the
 * iframe URL. The license never reaches the browser — the exchange is
 * server-side here.
 */
import { definePlugin } from "emdash";
import type { PaibaoOperatorOptions } from "./index";

const ID = "paibao-operator";
const VERSION = "0.2.0";
const DEFAULT_CENTRAL = "https://console.paibao.ai";

interface EmbedResult {
  ok: boolean;
  url?: string;
  reason?: "unconfigured" | "inactive" | "error" | "fetch_failed";
  status?: number;
}

export function createPlugin(options: PaibaoOperatorOptions = {}) {
  return definePlugin({
    id: ID,
    version: VERSION,
    routes: {
      embed: {
        // Native single-arg handler. Returns JSON consumed by the React admin page.
        handler: async (ctx: {
          kv: { get(key: string): Promise<unknown> };
          http?: { fetch: typeof fetch };
          log?: { error(message: string): void };
        }): Promise<EmbedResult> => {
          const license = (await ctx.kv.get("settings:license_key")) || options.licenseKey;
          const slug = (await ctx.kv.get("settings:site_slug")) || options.siteSlug;
          const central =
            options.centralUrl ||
            (await ctx.kv.get("settings:central_url")) ||
            DEFAULT_CENTRAL;
          if (!license || !slug) return { ok: false, reason: "unconfigured" };
          try {
            const doFetch = (ctx.http?.fetch ?? fetch) as typeof fetch;
            const r = await doFetch(`${central}/api/embed-token`, {
              method: "POST",
              headers: { "X-License-Key": String(license) },
            });
            if (r.status === 402) return { ok: false, reason: "inactive" };
            if (!r.ok) return { ok: false, reason: "error", status: r.status };
            const { token } = (await r.json()) as { token: string };
            const url = new URL("/operator/embed", String(central));
            url.searchParams.set("embed", "1");
            url.searchParams.set("site", String(slug));
            url.searchParams.set("t", token);
            return { ok: true, url: url.toString() };
          } catch (e) {
            ctx.log?.error?.(`paibao-operator embed fetch failed: ${String(e)}`);
            return { ok: false, reason: "fetch_failed" };
          }
        },
      },
    },
  });
}

export default createPlugin;
