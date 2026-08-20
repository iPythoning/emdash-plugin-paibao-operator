/**
 * Admin UI (native React). The "AI 运营官" page asks the plugin's `embed` route
 * for a license-scoped embed URL, then iframes the central operator console.
 * Config (license_key / site_slug / central_url) lives in plugin KV settings.
 */
import { useEffect, useState } from "react";

type EmbedState =
  | { phase: "loading" }
  | { phase: "ready"; url: string }
  | { phase: "blocked"; reason: string };

const REASON_TEXT: Record<string, string> = {
  unconfigured: "尚未配置 license key 与站点标识。在插件设置里填入 paibao.ai 订阅信息后即可使用。",
  inactive: "订阅未激活或已过期。请在 paibao.ai 续订后重试。",
  error: "无法连接 paibao.ai 运营服务,请稍后重试。",
  fetch_failed: "无法连接 paibao.ai 运营服务,请稍后重试。",
};

function OperatorPage() {
  const [state, setState] = useState<EmbedState>({ phase: "loading" });

  useEffect(() => {
    let alive = true;
    fetch("/_emdash/api/plugins/paibao-operator/embed")
      .then((res) => res.json())
      .then((payload: unknown) => {
        if (!alive) return;
        const r = unwrapEmbedResult(payload);
        if (r?.ok && r.url) setState({ phase: "ready", url: r.url });
        else setState({ phase: "blocked", reason: r?.reason ?? "error" });
      })
      .catch(() => alive && setState({ phase: "blocked", reason: "error" }));
    return () => {
      alive = false;
    };
  }, []);

  if (state.phase === "loading") {
    return <div style={{ padding: 24, color: "#6b7280" }}>正在连接 AI 运营官…</div>;
  }
  if (state.phase === "blocked") {
    return (
      <div style={{ padding: 32, maxWidth: 560 }}>
        <h2 style={{ margin: "0 0 8px" }}>AI 运营官 · paibao.ai</h2>
        <p style={{ color: "#6b7280", lineHeight: 1.6 }}>
          {REASON_TEXT[state.reason] ?? REASON_TEXT.error}
        </p>
      </div>
    );
  }
  return (
    <iframe
      src={state.url}
      title="AI 运营官"
      style={{ width: "100%", height: "calc(100vh - 56px)", border: 0, display: "block" }}
      allow="clipboard-write"
    />
  );
}

export const pages = {
  "/operator": OperatorPage,
};

function unwrapEmbedResult(payload: unknown): { ok?: boolean; url?: string; reason?: string } | null {
  if (!payload || typeof payload !== "object") return null;
  const root = payload as { data?: unknown; ok?: boolean; url?: string; reason?: string };
  const data = root.data && typeof root.data === "object" ? root.data : root;
  return data as { ok?: boolean; url?: string; reason?: string };
}
