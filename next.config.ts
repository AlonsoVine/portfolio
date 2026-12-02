import type { NextConfig } from "next";

// Servido en la raíz de escritorio.alonsovine.com: sin basePath
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  reactCompiler: true,
  turbopack: {
    // Un package-lock.json vacío en la carpeta padre confunde la detección del workspace.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
