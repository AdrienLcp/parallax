import type React from 'react'

import { DEFAULT_GAME_ID, type GameId } from '@/features/games/games'
import { WaitingWords } from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './play-page.sass'
import './play-page-skeleton.sass'

type PlayPageSkeletonProps = {
  /** The game the room plays, once the phone knows it. */
  game?: GameId
  /** The wait already outlasted a beat: it shows at once. */
  hasWaited?: boolean
}

/**
 * A phone before it holds its seat, or before its controller arrives: said in
 * words, since what lands depends on the room — a lobby sheet, a game's pad
 * mid-match, or a refusal — and on the game, each sheet its own.
 */
export const PlayPageSkeleton: React.FC<PlayPageSkeletonProps> = ({
  game,
  hasWaited
}) => {
  const translate = useTranslate()

  return (
    <WaitingWords
      className='play-page play-page-skeleton'
      data-game={game ?? DEFAULT_GAME_ID}
      hasWaited={hasWaited}
      label={translate(
        game === undefined ? 'play.connecting' : 'shell.loading'
      )}
    />
  )
}
