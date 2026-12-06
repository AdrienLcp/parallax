import { AriaRouterProvider, NavigationStage } from '@adrienlcp/react-router'
import type React from 'react'
import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation, useMatch } from 'react-router'

import { paths } from '@/infrastructure/router/navigation'
import { pageSkeletonAt } from '@/infrastructure/router/page-skeletons'
import { AppShell } from '@/presentation/app-shell'
import { focusMain } from '@/presentation/components/main'

const useFocusMainOnNavigation = (): void => {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return
    }

    previousPathname.current = pathname
    focusMain({ preventScroll: true })
  }, [pathname])
}

const useIsGamePage = (): boolean => {
  const playMatch = useMatch(paths.play)
  const screenMatch = useMatch(paths.screen)

  return playMatch !== null || screenMatch !== null
}

export const RootRoute: React.FC = () => {
  const isGamePage = useIsGamePage()
  useFocusMainOnNavigation()

  return (
    <AriaRouterProvider>
      <AppShell isFullBleed={isGamePage}>
        <NavigationStage
          skeletonOf={({ pathname }) => {
            const Skeleton = pageSkeletonAt(pathname)

            return Skeleton === null ? null : <Skeleton hasWaited />
          }}
        >
          <Outlet />
        </NavigationStage>
      </AppShell>
      <ScrollRestoration />
    </AriaRouterProvider>
  )
}
