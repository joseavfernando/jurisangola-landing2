import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // necessário para o Docker funcionar bem
};

export default nextConfig;