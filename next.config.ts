import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  // 禁用 Next.js 热重载，由 nodemon 处理重编译
  reactStrictMode: false,
  webpack: (config, { dev }) => {
    if (dev) {
      // 禁用 webpack 的热模块替换
      config.watchOptions = {
        ignored: ['**/*'], // 忽略所有文件变化
      };
    }
    return config;
  },
  eslint: {
    // 构建时忽略ESLint错误
    ignoreDuringBuilds: true,
  },
  // Production deployment fixes
  output: 'standalone',
  experimental: {
    // Fix for deployment issues
    serverComponentsExternalPackages: [],
  },
  // Add image domains for deployment
  images: {
    domains: ['p0k5x8e9c511-deploy.space.z.ai'],
  },
};

export default nextConfig;
