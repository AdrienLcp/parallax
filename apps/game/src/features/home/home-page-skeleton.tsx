import type React from 'react'

import { useBackdropTone } from '@/features/display-tuning/use-backdrop-tone'
import { useFullscreen } from '@/features/fullscreen/use-fullscreen'
import { DEFAULT_GAME_ID, GAME_IDS, games } from '@/features/games/games'
import { useArrivingGameParam } from '@/infrastructure/router/navigation'
import { Skeleton } from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import '@/features/fullscreen/fullscreen-switch.sass'
import './game-tabs.sass'
import './home-page.sass'
import './home-page-skeleton.sass'

type HomePageSkeletonProps = {
  /** The wait already outlasted a beat: it shows at once. */
  hasWaited?: boolean
}

/**
 * The game choice before its page arrives, laid out by the page's own
 * classes: the plaques, the fullscreen switch and the button as blocks, each
 * plaque as wide as its game's name; the name, the players, the arena and
 * the cues already standing, since the app knows them.
 */
export const HomePageSkeleton: React.FC<HomePageSkeletonProps> = ({
  hasWaited
}) => {
  const translate = useTranslate()
  const gameId = useArrivingGameParam() ?? DEFAULT_GAME_ID
  const game = games[gameId]
  const { isAvailable: hasFullscreen } = useFullscreen()
  useBackdropTone('var(--host-backdrop)')

  return (
    <Skeleton
      className='home-page home-page-skeleton'
      data-game={gameId}
      hasWaited={hasWaited}
      label={translate('shell.loading')}
    >
      <div className='home-display'>
        <div className='home-head'>
          {GAME_IDS.length > 1 && (
            <div className='game-tabs'>
              {GAME_IDS.map((id) => (
                <span className='game-tab game-tab-bone' key={id}>
                  <span className='game-tab-name'>
                    {translate(games[id].name)}
                  </span>
                </span>
              ))}
            </div>
          )}
          <div className='game-head'>
            <p className='game-name'>{translate(game.name)}</p>
            {hasFullscreen && (
              <span className='fullscreen-switch fullscreen-bone'>
                <span className='fullscreen-icon' />
              </span>
            )}
            <p className='game-players'>
              {translate('screen.players', {
                fewest: game.players.fewest,
                most: game.players.most
              })}
            </p>
          </div>
        </div>
        <div className='game-showcase'>
          <game.Preview isShowcase />
        </div>
        <div className='home-foot'>
          <game.Cues />
          <span className='open-room-bone' />
        </div>
      </div>
    </Skeleton>
  )
}
