import { createMDX } from "fumadocs-mdx/next";

const nextConfig = {
  output: "export",
  images: { unoptimized: true },
};

const withMDX = createMDX();
export default withMDX(nextConfig);
