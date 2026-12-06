import { WAITING_STATUS_DELAY_MS } from '@adrienlcp/react'
import type React from 'react'
import {
  startTransition,
  useEffect,
  useRef,
  useState,
  ViewTransition
} from 'react'
import {
  type NavigateOptions,
  Outlet,
  ScrollRestoration,
  useHref,
  useLocation,
  useMatch,
  useNavigate,
  useNavigation
} from 'react-router'

import { paths } from '@/infrastructure/router/navigation'
import {
  type PageSkeleton,
  pageSkeletonAt
} from '@/infrastructure/router/page-skeletons'
import { AppShell } from '@/presentation/app-shell'
import { focusMain } from '@/presentation/components/main'
import { RouterProvider } from '@/presentation/components/router-provider'

declare module 'react-aria-components' {
  interface RouterConfig {
    routerOptions: NavigateOptions
  }
}

const ABSOLUTE_URL = /^[a-z][a-z\d+.-]*:/i

/** react-router resolves every href against the route; an external URL stays whole. */
const useRouterHref = (href: string): string => {
  const routeHref = useHref(href)

  return ABSOLUTE_URL.test(href) ? href : routeHref
}

const hrefResolution = { useHref: useRouterHref }

/**
 * A navigation superseded by the next one rejects with `AbortError`:
 * expected control flow, not a failure.
 */
const ignoreSupersededNavigation = (error: unknown): void => {
  if (error instanceof Error && error.name === 'AbortError') {
    return
  }

  throw error
}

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

/**
 * The skeleton of the page a navigation is loading, once it has outlasted a
 * beat; until then the page being left stays up, its press pending.
 */
const useSlowNavigationSkeleton = (): {
  key: string
  Skeleton: PageSkeleton
} | null => {
  const { pathname } = useLocation()
  const target = useNavigation().location
  const [slowKey, setSlowKey] = useState<string | null>(null)
  const Skeleton =
    target === undefined || target.pathname === pathname
      ? null
      : pageSkeletonAt(target.pathname)
  const waitKey = Skeleton === null ? null : (target?.key ?? null)

  useEffect(() => {
    if (waitKey === null) {
      return
    }

    // A transition, so the page being left cross-fades into the skeleton.
    const timer = window.setTimeout(() => {
      startTransition(() => setSlowKey(waitKey))
    }, WAITING_STATUS_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [waitKey])

  return Skeleton === null || slowKey !== waitKey
    ? null
    : { key: `waiting-${waitKey}`, Skeleton }
}

export const RootRoute: React.FC = () => {
  const navigate = useNavigate()
  const isGamePage = useIsGamePage()
  const { pathname } = useLocation()
  const slowNavigation = useSlowNavigationSkeleton()
  useFocusMainOnNavigation()

  return (
    <RouterProvider
      navigate={(path, options) => {
        void Promise.resolve(navigate(path, options)).catch(
          ignoreSupersededNavigation
        )
      }}
      {...hrefResolution}
    >
      <AppShell isFullBleed={isGamePage}>
        <ViewTransition
          default='none'
          enter='auto'
          exit='auto'
          key={slowNavigation?.key ?? pathname}
        >
          {slowNavigation === null ? (
            <Outlet />
          ) : (
            <slowNavigation.Skeleton hasWaited />
          )}
        </ViewTransition>
      </AppShell>
      <ScrollRestoration />
    </RouterProvider>
  )
}
