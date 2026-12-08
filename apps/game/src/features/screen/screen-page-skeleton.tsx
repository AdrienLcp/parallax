import type React from 'react'

import { ROOM_SEAT_LIMIT } from '@parallax/protocol/room'

import { useBackdropTone } from '@/features/display-tuning/use-backdrop-tone'
import { useFullscreen } from '@/features/fullscreen/use-fullscreen'
import { DEFAULT_GAME_ID, type GameId, games } from '@/features/games/games'
import { useArrivingGameParam } from '@/infrastructure/router/navigation'
import { readStoredScreenRoom } from '@/infrastructure/storage/screen-room-storage'
import { Skeleton } from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { PLAQUE_STYLES, SHELF_SHADOW_STYLE, WALL_STYLE } from './back-wall'

import '@/features/fullscreen/fullscreen-switch.sass'
import './back-to-games.sass'
import './screen-page.sass'
import './screen-room.sass'
import './room-wall.sass'
import './seat-roster.sass'
import './sound-switch.sass'
import './screen-page-skeleton.sass'

const SLOTS = Array.from({ length: ROOM_SEAT_LIMIT }, (_, slot) => slot)

/** Turns the lettering dark on a light backdrop until the page's own tuning, which does it, has loaded. */
const BackdropTone: React.FC = () => {
  useBackdropTone('var(--host-backdrop)')

  return null
}

/**
 * The game the arriving display will show: the one its address names, else
 * the default a fresh room opens on, or `null` when it takes back a room
 * whose game the phones may have changed since.
 */
const useArrivingGame = (): GameId | null => {
  const askedGame = useArrivingGameParam()
  const storedRoom = readStoredScreenRoom()

  if (askedGame !== null) return askedGame

  return storedRoom.status === 'success' && storedRoom.data !== null
    ? null
    : DEFAULT_GAME_ID
}

type ScreenPageSkeletonProps = {
  /** The game the room plays, `null` when only the room knows it; by default, the one the arriving display will show. */
  game?: GameId | null
  /** The wait already outlasted a beat: it shows at once. */
  hasWaited?: boolean
  /** Drawn inside the page, whose tuning already tones the lettering. */
  isTuned?: boolean
}

/**
 * The display before its room opens, on the room's own wall: the QR card,
 * the plaque, the seats and the room's controls as blocks, where they will
 * hang; the lettering, the cues and the game's arena already standing, since
 * the app knows them.
 * A room taken back plays a game only it knows: its frame stands alone,
 * without the game's line, cues and arena.
 */
export const ScreenPageSkeleton: React.FC<ScreenPageSkeletonProps> = ({
  game,
  hasWaited,
  isTuned = false
}) => {
  const translate = useTranslate()
  const arrivingGame = useArrivingGame()
  const gameId = game === undefined ? arrivingGame : game
  const shown = gameId === null ? null : games[gameId]
  const { isAvailable: hasFullscreen } = useFullscreen()

  return (
    <Skeleton
      className='screen-page screen-page-skeleton'
      data-game={gameId ?? DEFAULT_GAME_ID}
      hasWaited={hasWaited}
      label={translate(shown === null ? 'shell.loading' : 'screen.opening')}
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
            {shown !== null && (
              <p className='wall-waiting'>
                {translate('screen.players', {
                  fewest: shown.players.fewest,
                  most: shown.players.most
                })}
              </p>
            )}
          </div>
          {shown !== null && (
            <div className='wall-piece wall-cues' style={WALL_STYLE.cues}>
              <shown.Cues />
            </div>
          )}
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
          <div className='seat-controls'>
            <span className='sound-switch control-bone'>
              <span className='sound-icon' />
            </span>
            {hasFullscreen && (
              <span className='fullscreen-switch control-bone'>
                <span className='fullscreen-icon' />
              </span>
            )}
            <span className='back-to-games control-bone'>
              <span className='hold-gauge' />
              <span className='control-name'>
                {translate('screen.backToGames.label')}
              </span>
            </span>
          </div>
        </div>
        {shown !== null && (
          <div className='arena'>
            <shown.Preview />
          </div>
        )}
      </div>
    </Skeleton>
  )
}
