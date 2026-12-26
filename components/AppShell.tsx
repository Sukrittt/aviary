'use client'

import { useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useAppearance } from './AppearanceProvider'
import { isAppPage } from './OnboardingGate'

// Lazy: this shell wraps every page, and public pages never show these.
const AppOverlays = dynamic(() => import('./AppOverlays').then((m) => m.AppOverlays))

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? ''
  const { theme, density } = useAppearance()
  // Once loaded they stay mounted: the changelog card is claimed only once, so
  // unmounting it on a soft navigation would lose it. Each hides itself off-app.
  const onAppPage = isAppPage(pathname)
  const [showOverlays, setShowOverlays] = useState(onAppPage)
  if (onAppPage && !showOverlays) setShowOverlays(true)

  // Every route draws its own chrome (sidebar, headers, tabbar); this shell
  // only carries the theme/density classes and the expense nav flag.
  const isExpenseRoute = pathname.startsWith('/expense') || pathname === '/insights' || pathname.startsWith('/investments') || pathname.startsWith('/account') || pathname.startsWith('/admin')

  return (
    <main
      // Light is the default; resolved saved choices override it.
      className={`mc-page ${theme ? `theme-${theme}` : ''} density-${density} ${isExpenseRoute ? 'expense-shell' : ''}`}
    >
      <div className="mc-layout">
        <section className="mc-main">{children}</section>
      </div>
      {showOverlays && <AppOverlays />}
    </main>
  )
}
