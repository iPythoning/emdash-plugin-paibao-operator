/**
 * Sandbox layer — runs in the EmDash plugin sandbox. Embeds the Paibao AI Operator console
 * into the client's EmDash admin. The console (generation, dynamic knowledge base, GEO) runs
 * centrally and is metered by the site's paibao.ai subscription; the iframe carries the site's
 * license key, and the central service returns 402 if the subscription is inactive.
 *
 * Open-core: no generation engine ships here — this is a thin embed shell.
 */
import { definePlugin } from "emdash";

const DEFAULT_CENTRAL = "https://console.paibao.ai";

function embedUrl(central, slug, license) {
	const u = new URL(central);
	u.searchParams.set("embed", "1");
	u.searchParams.set("site", slug);
	u.searchParams.set("key", license);
	return u.toString();
}

export default definePlugin({
	id: "paibao-operator",
	version: "0.1.0",
	capabilities: ["network:fetch"],
	adminPages: [
		{ path: "/operator", label: "AI Operator", icon: "sparkles" },
		{ path: "/settings", label: "AI Operator settings", icon: "settings" },
	],

	routes: {
		// Main page: embed the central operator console scoped to this site by its license key.
		operator: {
			handler: async (_routeCtx, ctx) => {
				const license = await ctx.kv.get("settings:license_key");
				const slug = await ctx.kv.get("settings:site_slug");
				const central = (await ctx.kv.get("settings:central_url")) || DEFAULT_CENTRAL;
				if (!license || !slug) {
					return {
						blocks: [
							{ _type: "heading", text: "AI Operator · paibao.ai" },
							{ _type: "text", text: "Not activated yet. Open “AI Operator settings” and enter your paibao.ai license key + site slug. Then generate GEO content, run knowledge interviews, and publish — all from here." },
							{ _type: "link", url: `${central}/pricing`, label: "View plans →" },
						],
					};
				}
				const url = embedUrl(central, slug, license);
				return {
					blocks: [
						{ _type: "iframe", url, height: 900 },
						{ _type: "link", url, label: "Open in a new tab ↗" },
					],
				};
			},
		},

		// Settings: store the license key, site slug, and (optional) central URL override.
		settings: {
			handler: async (routeCtx, ctx) => {
				if (routeCtx?.method === "POST" && routeCtx.body) {
					await ctx.kv.set("settings:license_key", String(routeCtx.body.license_key || "").trim());
					await ctx.kv.set("settings:site_slug", String(routeCtx.body.site_slug || "").trim());
					const central = String(routeCtx.body.central_url || "").trim();
					if (central) await ctx.kv.set("settings:central_url", central);
					return { redirect: "/operator" };
				}
				return {
					form: {
						action: "/settings",
						method: "POST",
						fields: [
							{ name: "license_key", label: "License key", type: "text", value: (await ctx.kv.get("settings:license_key")) || "" },
							{ name: "site_slug", label: "Site slug (in paibao registry)", type: "text", value: (await ctx.kv.get("settings:site_slug")) || "" },
							{ name: "central_url", label: "Service URL (optional)", type: "url", value: (await ctx.kv.get("settings:central_url")) || DEFAULT_CENTRAL },
						],
						submitLabel: "Save",
					},
				};
			},
		},
	},
});
