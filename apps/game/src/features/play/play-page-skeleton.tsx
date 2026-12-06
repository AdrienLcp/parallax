import type React from 'react'

import { DEFAULT_GAME_ID, GAME_IDS, type GameId } from '@/features/games/games'
import { Skeleton } from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import '@/features/room/lobby-sheet.sass'
import './play-page.sass'
import './play-page-skeleton.sass'

type PlayPageSkeletonProps = {
  /** The game the room plays, once the phone knows it. */
  game?: GameId
  /** The wait already outlasted a beat: it shows at once. */
  hasWaited?: boolean
}

/**
 * A phone before it holds its seat, or before its controller arrives: the
 * lobby sheet it opens on, laid out by the sheet's own classes, its games,
 * top, name and ready button as blocks.
 */
export const PlayPageSkeleton: React.FC<PlayPageSkeletonProps> = ({
  game = DEFAULT_GAME_ID,
  hasWaited
}) => {
  const translate = useTranslate()

  return (
    <Skeleton
      className='play-page play-page-skeleton'
      data-game={game}
      hasWaited={hasWaited}
      label={translate('play.connecting')}
    >
      <div className='lobby-sheet'>
        <span className='leave-bone' />
        {GAME_IDS.length > 1 && (
          <div className='lobby-games'>
            {GAME_IDS.map((id) => (
              <span className='game-bone' key={id} />
            ))}
          </div>
        )}
        <div className='lobby-form'>
          <div className='lobby-seat'>
            <span className='top-bone' />
            <span className='name-bone' />
          </div>
          <div className='lobby-action'>
            <span className='ready-bone' />
            <span className='count-bone' />
          </div>
        </div>
      </div>
    </Skeleton>
  )
}
