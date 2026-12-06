import type React from 'react'
import { matchPath } from 'react-router'

import { HomePageSkeleton } from '@/features/home/home-page-skeleton'
import { LegalPageSkeleton } from '@/features/legal/legal-page-skeleton'
import { PlayPageSkeleton } from '@/features/play/play-page-skeleton'
import { ScreenPageSkeleton } from '@/features/screen/screen-page-skeleton'

import { paths } from './navigation'

export type PageSkeleton = React.ComponentType<{ hasWaited?: boolean }>

/**
 * What each page draws while its code loads, bundled with the app so it shows
 * before the page does. The ships' lab, linked from nowhere, has none.
 */
export const pageSkeletons: Partial<
  Record<(typeof paths)[keyof typeof paths], PageSkeleton>
> = {
  [paths.home]: HomePageSkeleton,
  [paths.legal]: LegalPageSkeleton,
  [paths.play]: PlayPageSkeleton,
  [paths.screen]: ScreenPageSkeleton
}

/** The skeleton of the page at `pathname`, or `null` when it has none. */
export const pageSkeletonAt = (pathname: string): PageSkeleton | null => {
  const path = Object.values(paths).find(
    (candidate) => matchPath(candidate, pathname) !== null
  )

  return path === undefined ? null : (pageSkeletons[path] ?? null)
}
