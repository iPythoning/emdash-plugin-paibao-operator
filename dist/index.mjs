//#region src/index.ts
const ID = "paibao-operator";
const VERSION = "0.2.0";
function emdashPaibaoOperator(options = {}) {
	return {
		id: ID,
		version: VERSION,
		format: "native",
		entrypoint: "emdash-plugin-paibao-operator/plugin",
		adminEntry: "emdash-plugin-paibao-operator/admin",
		options,
		capabilities: ["network:fetch"],
		allowedHosts: ["console.paibao.ai", "operator.paibao.ai"],
		adminPages: [{
			path: "/operator",
			label: "AI 运营官",
			icon: "sparkles"
		}]
	};
}
//#endregion
export { emdashPaibaoOperator as default, emdashPaibaoOperator };
