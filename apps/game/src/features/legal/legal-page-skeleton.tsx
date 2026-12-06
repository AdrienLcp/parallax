import type React from 'react'

import { Skeleton } from '@/presentation/components/skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './legal-page.sass'
import './legal-page-skeleton.sass'

const SECTIONS = [
  'publisher',
  'host',
  'storage',
  'measurement',
  'third-parties',
  'rights'
]
const LINES = ['first', 'second', 'last']

type LegalPageSkeletonProps = {
  /** The wait already outlasted a beat: it shows at once. */
  hasWaited?: boolean
}

/** The legal notice before its page arrives: its title, then each section's heading and lines as blocks. */
export const LegalPageSkeleton: React.FC<LegalPageSkeletonProps> = ({
  hasWaited
}) => {
  const translate = useTranslate()

  return (
    <Skeleton
      className='legal-page legal-page-skeleton'
      hasWaited={hasWaited}
      label={translate('shell.loading')}
    >
      <div className='legal-document'>
        <p className='legal-title'>{translate('legal.title')}</p>
        <span className='line-bone legal-intro' />
        {SECTIONS.map((section) => (
          <div className='legal-section' key={section}>
            <span className='heading-bone' />
            {LINES.map((line) => (
              <span className='line-bone' data-line={line} key={line} />
            ))}
          </div>
        ))}
      </div>
    </Skeleton>
  )
}
