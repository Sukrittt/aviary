import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { AppShell } from './AppShell'

const nav = vi.hoisted(() => ({ pathname: '/' }))
vi.mock('next/navigation', () => ({ usePathname: () => nav.pathname, useRouter: () => ({}) }))
vi.mock('./AppearanceProvider', () => ({ useAppearance: () => ({ theme: 'light', density: 'comfortable' }) }))
vi.mock('./AppOverlays', () => ({ AppOverlays: () => <div>overlays</div> }))

it.each(['/expense', '/account/recurring', '/insights'])('loads the app overlays on %s', async (pathname) => {
  nav.pathname = pathname
  render(<AppShell>page</AppShell>)
  expect(await screen.findByText('overlays')).toBeInTheDocument()
})

it.each(['/', '/blog/student-budget-india', '/legal/pricing', '/sign-in'])('leaves them out on %s', async (pathname) => {
  nav.pathname = pathname
  render(<AppShell>page</AppShell>)
  await new Promise((r) => setTimeout(r, 20))
  expect(screen.queryByText('overlays')).toBeNull()
})
