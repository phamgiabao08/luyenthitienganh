import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg", "microsoft-cognitiveservices-speech-sdk"],
  // Ảnh đề bài được đọc lúc chấm bài nói, nên phải có mặt trên máy chủ.
  outputFileTracingIncludes: { "/**": ["./public/images/**"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
