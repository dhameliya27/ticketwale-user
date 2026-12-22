import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  poweredByHeader: false,
  async rewrites() {
    const value = process.env.TICKETWALE_API_BASE_URL?.trim();
    if (!value) return [];
    let target: URL;
    try {
      target = new URL(value);
    } catch {
      throw new Error('TICKETWALE_API_BASE_URL must be an HTTP or HTTPS backend origin.');
    }
    if (!['http:', 'https:'].includes(target.protocol) || target.pathname !== '/' ||
        target.search || target.hash || target.username || target.password) {
      throw new Error('TICKETWALE_API_BASE_URL must be an HTTP or HTTPS backend origin.');
    }
    return ['/api/v1/public-auth/:path*', '/api/v1/public/events/:path*', '/api/uploads/:path*']
      .map(source => ({ source, destination: target.origin + source }));
  },
};

export default nextConfig;
