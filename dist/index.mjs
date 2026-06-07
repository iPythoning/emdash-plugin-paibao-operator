/**
 * Manifest layer (trusted) — declares the plugin's identity, capabilities, allowed network
 * hosts, the sandbox entrypoint, and the admin page. Per EmDash 0.7 plugins are two-layer:
 * this manifest + a sandboxed `./sandbox` entry (definePlugin).
 */
function emdashPaibaoOperator() {
	return {
		id: "paibao-operator",
		version: "0.1.0",
		capabilities: ["network:fetch"],
		allowedHosts: ["console.paibao.ai"],
		entrypoint: "emdash-plugin-paibao-operator/sandbox",
		format: "standard",
		options: {},
		adminPages: [{ path: "/operator", label: "AI Operator", icon: "sparkles" }],
	};
}

export { emdashPaibaoOperator as default, emdashPaibaoOperator };
