# emdash-plugin-paibao-operator

<!-- bmc:front -->
<p align="center"><a href="https://buymeacoffee.com/dayongfan"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&amp;emoji=&amp;slug=dayongfan&amp;button_colour=FFDD00&amp;font_colour=000000&amp;font_family=Cookie&amp;outline_colour=000000&amp;coffee_colour=ffffff" alt="Buy me a coffee"></a></p>
<!-- /bmc:front -->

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

<!-- bmc:middle -->
<p align="center"><a href="https://buymeacoffee.com/dayongfan"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&amp;emoji=&amp;slug=dayongfan&amp;button_colour=FFDD00&amp;font_colour=000000&amp;font_family=Cookie&amp;outline_colour=000000&amp;coffee_colour=ffffff" alt="Buy me a coffee"></a></p>
<!-- /bmc:middle -->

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

MIT with an additional No-Claude restriction. See [LICENSE](LICENSE). Versions published before this change remain available under the GNU GPL.

<!-- bmc:end -->
<p align="center"><a href="https://buymeacoffee.com/dayongfan"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&amp;emoji=&amp;slug=dayongfan&amp;button_colour=FFDD00&amp;font_colour=000000&amp;font_family=Cookie&amp;outline_colour=000000&amp;coffee_colour=ffffff" alt="Buy me a coffee"></a></p>
<!-- /bmc:end -->
