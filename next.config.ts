import type { NextConfig } from 'next';

const dominio = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://dermabichos.com.br').host.replace(/^www\./, '');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  /** www.dermabichos.com.br → dermabichos.com.br (301), mantendo o caminho. */
  async redirects() {
    return [
      {
        source: '/:caminho*',
        has: [{ type: 'host', value: `www.${dominio}` }],
        destination: `https://${dominio}/:caminho*`,
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
