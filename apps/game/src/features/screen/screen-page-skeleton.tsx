import type React from 'react'

import { ROOM_SEAT_LIMIT } from '@parallax/protocol/room'

import { useBackdropTone } from '@/features/display-tuning/use-backdrop-tone'
import { DEFAULT_GAME_ID, games } from '@/features/games/games'
import { useArrivingGameParam } from '@/infrastructure/router/navigation'
import { Skeleton } from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { PLAQUE_STYLES, SHELF_SHADOW_STYLE, WALL_STYLE } from './back-wall'

import './screen-page.sass'
import './screen-room.sass'
import './room-wall.sass'
import './seat-roster.sass'
import './screen-page-skeleton.sass'

const SLOTS = Array.from({ length: ROOM_SEAT_LIMIT }, (_, slot) => slot)

/** Turns the lettering dark on a light backdrop until the page's own tuning, which does it, has loaded. */
const BackdropTone: React.FC = () => {
  useBackdropTone('var(--host-backdrop)')

  return null
}

type ScreenPageSkeletonProps = {
  /** The wait already outlasted a beat: it shows at once. */
  hasWaited?: boolean
  /** Drawn inside the page, whose tuning already tones the lettering. */
  isTuned?: boolean
}

/**
 * The display before its room opens, on the room's own wall: the QR card,
 * the plaque and the seats as blocks, where they will hang; the lettering,
 * the cues and the game's arena already standing, since the app knows them.
 */
export const ScreenPageSkeleton: React.FC<ScreenPageSkeletonProps> = ({
  hasWaited,
  isTuned = false
}) => {
  const translate = useTranslate()
  const gameId = useArrivingGameParam() ?? DEFAULT_GAME_ID
  const { Cues, players, Preview } = games[gameId]

  return (
    <Skeleton
      className='screen-page screen-page-skeleton'
      data-game={gameId}
      hasWaited={hasWaited}
      label={translate('screen.opening')}
    >
      {!isTuned && <BackdropTone />}
      <div className='screen-room'>
        <div className='room-wall'>
          <div className='wall-piece wall-qr' style={WALL_STYLE.qr}>
            <span className='qr-bone' />
          </div>
          <div className='wall-piece wall-title' style={WALL_STYLE.title}>
            <p className='wall-heading'>{translate('screen.join')}</p>
            <span className='plaque-bone' />
            <p className='wall-waiting'>
              {translate('screen.players', {
                fewest: players.fewest,
                most: players.most
              })}
            </p>
          </div>
          <div className='wall-piece wall-cues' style={WALL_STYLE.cues}>
            <Cues />
          </div>
        </div>
        <div className='seat-roster'>
          <span className='shelf-shadow' style={SHELF_SHADOW_STYLE} />
          {SLOTS.map((slot) => (
            <span
              className='wall-piece seat-bone'
              key={slot}
              style={PLAQUE_STYLES[slot]}
            />
          ))}
        </div>
        <div className='arena'>
          <Preview />
        </div>
      </div>
    </Skeleton>
  )
}
