import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Every page's metadata is static, so there's nothing to stream: keep <title> and
  // description in <head> for every user agent, not just the bots Next recognizes.
  htmlLimitedBots: /.*/,
  // Only our own pages may frame the app, so another site can't trick a signed-in user
  // into clicking it. X-Frame-Options covers browsers without frame-ancestors.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
        ],
      },
    ]
  },
}

// Blog posts (content/blog/*.mdx). remark-gfm for tables. Passed by name so it works under Turbopack too.
export default createMDX({ options: { remarkPlugins: [['remark-gfm']] } })(nextConfig)
