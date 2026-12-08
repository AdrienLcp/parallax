import type React from 'react'

import { Skeleton } from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './legal-page.sass'
import './legal-page-skeleton.sass'

type LegalPageSkeletonProps = {
  /** The wait already outlasted a beat: it shows at once. */
  hasWaited?: boolean
}

/**
 * The legal notice before its page arrives: its title where it stands, and
 * the wait in words where the text begins, since how many lines each section
 * wraps to depends on the width and the language.
 */
export const LegalPageSkeleton: React.FC<LegalPageSkeletonProps> = ({
  hasWaited
}) => {
  const translate = useTranslate()
  const label = translate('shell.loading')

  return (
    <Skeleton
      className='legal-page legal-page-skeleton'
      exit='words-leave'
      hasWaited={hasWaited}
      label={label}
    >
      <div className='legal-document'>
        <p className='legal-title'>{translate('legal.title')}</p>
        <p className='legal-intro waiting-words'>{label}</p>
      </div>
    </Skeleton>
  )
}
