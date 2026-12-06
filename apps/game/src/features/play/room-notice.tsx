import type React from 'react'

import type { RoomCode } from '@parallax/protocol/identifiers'

import { paintBrowserBarBehind, reloadPage } from '@/infrastructure/browser'
import { Button } from '@/presentation/components/button'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import type { PlainTranslationKey } from '@/presentation/i18n/translation'

import './room-notice.sass'

type RoomNoticeProps = {
  /** Whether a fresh attempt may get in: a full room may free a seat, a closed one never reopens. */
  canRetry: boolean
  reason: PlainTranslationKey
  /** The room's plaque, above the notice; `null` when the address holds no code. */
  roomCode: RoomCode | null
}

/** What a phone shows on the felt when the room turned it away. */
export const RoomNotice: React.FC<RoomNoticeProps> = ({
  canRetry,
  reason,
  roomCode
}) => {
  const translate = useTranslate()

  return (
    <section className='room-notice' ref={paintBrowserBarBehind}>
      {roomCode !== null && (
        <p className='room-plaque'>
          <span className='plaque-label'>{translate('play.room')} </span>
          {roomCode}
        </p>
      )}
      <h1 className='notice-headline'>{translate(reason)}</h1>
      {canRetry && (
        <Button className='notice-retry' onPress={reloadPage}>
          {translate('play.retry')}
        </Button>
      )}
    </section>
  )
}
