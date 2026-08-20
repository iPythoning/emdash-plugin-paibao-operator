import { defineConfig } from "tsdown";
export default defineConfig({
  entry: { index: "src/index.ts", plugin: "src/plugin.ts", admin: "src/admin.tsx" },
  format: "esm",
  dts: true,
  external: ["react", "react-dom", "react/jsx-runtime", "emdash", "@emdash-cms/admin"],
});
