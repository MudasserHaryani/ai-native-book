import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  experimental: {
    mdxRs: true,
  },
  async redirects() {
    return [
      {
        source: "/chapters",
        destination: "/chapters/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
