import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  // Also emit a browser IIFE global so the compiled components are reachable
  // as window.ElixirUI.* (the shape design tools consume).
  globalName: "ElixirUI",
});
