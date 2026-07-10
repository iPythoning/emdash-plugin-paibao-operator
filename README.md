# emdash-plugin-paibao-operator

AI content operator (GEO) plugin for **EmDash CMS**. Embeds the Paibao AI Operator console
into your EmDash admin — generate GEO-optimized articles, run knowledge interviews, and
publish, all gated by your paibao.ai subscription license key.

Open-core: this is a **thin embed shell**. The generation engine (dynamic knowledge base,
expert interview, GEO) runs centrally and is metered by your subscription. No engine code ships
here.

## Structure (EmDash 0.7 two-layer plugin)

```
package.json              exports "." (manifest) + "./sandbox" (sandboxed entry)
dist/index.mjs            manifest: id, capabilities, allowedHosts, entrypoint, adminPages
dist/sandbox-entry.mjs    definePlugin: /operator (iframe to console) + /settings (license key)
```

## Install

```jsonc
// emdash plugin config — register the manifest
import paibaoOperator from "emdash-plugin-paibao-operator";
// ...add paibaoOperator() to your plugins list
```

Then open **AI Operator settings** in the admin, enter your license key + site slug
(from https://paibao.ai/operator), and use the **AI Operator** page.

## Requirements / notes

- EmDash **≥ 0.7** (two-layer manifest + sandbox).
- The sandbox layer may require Cloudflare **Workers Paid** (Worker Loader binding) depending
  on your EmDash deployment mode. Verify in your environment.
- `allowedHosts` is restricted to `console.paibao.ai`. Override the service URL in settings if
  self-hosting the console (add the host to `allowedHosts` in `dist/index.mjs`).

## License

GPL-2.0-or-later.

## Support

[![Buy me a coffee](https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=&slug=dayongfan&button_colour=FFDD00&font_colour=000000&font_family=Cookie&outline_colour=000000&coffee_colour=ffffff)](https://buymeacoffee.com/dayongfan)
