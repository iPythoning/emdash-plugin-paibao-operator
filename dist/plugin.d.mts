import { PaibaoOperatorOptions } from "./index.mjs";

//#region src/plugin.d.ts
declare function createPlugin(options?: PaibaoOperatorOptions): import("emdash").ResolvedPlugin<import("emdash").PluginStorageConfig>;
//#endregion
export { createPlugin, createPlugin as default };