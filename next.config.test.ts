import { describe, expect, it } from 'vitest'
import nextConfig from './next.config'

describe('next.config headers', () => {
  it('stops other sites from framing any page', async () => {
    const rules = (await nextConfig.headers?.()) ?? []
    const all = rules.find((rule) => rule.source === '/:path*')

    expect(all?.headers).toEqual(
      expect.arrayContaining([
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
      ])
    )
  })
})
