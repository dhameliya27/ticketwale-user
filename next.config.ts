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
    return [{
      source: '/api/v1/public-auth/:path*',
      destination: target.origin + '/api/v1/public-auth/:path*',
    }];
  },
};

export default nextConfig;
