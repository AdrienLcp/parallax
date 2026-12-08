import {
  classNames,
  WAITING_STATUS_DELAY_MS,
  WaitingStatus
} from '@adrienlcp/react'
import type React from 'react'
import { useEffect, useState, ViewTransition } from 'react'

import './skeleton.sass'

/** A skeleton mounted this soon after the last one left carries on its wait. */
const CHAIN_GAP_MS = 100

let shownCount = 0
let chainStartedAt = 0
let lastLeftAt = Number.NEGATIVE_INFINITY

/**
 * When the wait this skeleton draws began. A skeleton taking over from one
 * still on screen (the page's own after its route's, the controller's after
 * the seat's) carries on that wait, so it does not hide again for a beat.
 */
const waitStartFor = (hasWaited: boolean): number => {
  const now = performance.now()

  if (shownCount > 0 || now - lastLeftAt < CHAIN_GAP_MS) {
    return chainStartedAt
  }

  // Two beats back, so its own fade-in is already over and the view transition alone brings it in.
  return hasWaited ? now - 2 * WAITING_STATUS_DELAY_MS : now
}

type SkeletonProps = Omit<
  React.ComponentProps<'div'>,
  'aria-hidden' | 'children' | 'style'
> & {
  children: React.ReactNode
  /** The view transition class it leaves with; by default, held until the arriving screen covers it. */
  exit?: string
  /** The wait already outlasted a beat before this skeleton mounted: it shows at once. */
  hasWaited?: boolean
  /** What is awaited, said to a screen reader once the wait outlasts a beat. */
  label: string
}

/**
 * The root of a screen's skeleton: hidden from assistive technology, which
 * hears `label` instead, faded in once the wait outlasts a beat, and faded
 * out as the loaded screen takes its place.
 */
export const Skeleton: React.FC<SkeletonProps> = ({
  children,
  className,
  exit = 'fade-leave',
  hasWaited = false,
  label,
  ...props
}) => {
  const [wait] = useState(() => {
    const startedAt = waitStartFor(hasWaited)

    return { startedAt, waitedMs: performance.now() - startedAt }
  })

  useEffect(() => {
    shownCount += 1
    chainStartedAt = wait.startedAt

    return () => {
      shownCount -= 1
      lastLeftAt = performance.now()
    }
  }, [wait])

  return (
    <>
      <ViewTransition default='none' exit={exit}>
        <div
          {...props}
          aria-hidden='true'
          className={classNames('skeleton', className)}
          style={{ '--waited': `${wait.waitedMs}ms` }}
        >
          {children}
        </div>
      </ViewTransition>
      <WaitingStatus label={label} />
    </>
  )
}

type WaitingWordsProps = Omit<SkeletonProps, 'children'>

/**
 * The wait said in words where the screen to come has no known shape yet:
 * no block promises a layout that may never land.
 */
export const WaitingWords: React.FC<WaitingWordsProps> = (props) => (
  // Words cover nothing: they leave at once rather than linger over the text arriving where they stood.
  <Skeleton exit='words-leave' {...props}>
    <p className='waiting-words'>{props.label}</p>
  </Skeleton>
)
