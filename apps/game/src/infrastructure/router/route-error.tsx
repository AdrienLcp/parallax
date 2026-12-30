import type React from 'react'

import { reloadPage } from '@/infrastructure/browser'
import { AppShell } from '@/presentation/app-shell'
import { Button } from '@/presentation/components/button'
import { Main } from '@/presentation/components/main'
import { TextLink } from '@/presentation/components/text-link'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { paths, useCurrentPath, useRouteFailure } from './navigation'

import './route-error.sass'

/**
 * The root route's error boundary. It replaces the whole root route, so it
 * draws its own shell; without the router's link provider, its links are full
 * page loads, which is also what clears a half-broken state.
 */
export const ErrorScreen: React.FC = () => {
  const translate = useTranslate()
  const reason = useRouteFailure()

  return (
    <AppShell isFullBleed={false}>
      <Main className='route-error'>
        <title>{translate('crash.title')}</title>
        <h1 className='route-error-title'>{translate('crash.title')}</h1>
        <p className='route-error-message'>{translate('crash.message')}</p>
        <Button className='route-error-reload' onPress={reloadPage}>
          {translate('crash.reload')}
        </Button>
        <TextLink href={paths.home}>{translate('notFound.toHome')}</TextLink>
        <code className='route-error-detail'>{reason}</code>
      </Main>
    </AppShell>
  )
}

/** An address no route owns: said plainly, never silently rerouted. */
export const NotFoundPage: React.FC = () => {
  const translate = useTranslate()
  const path = useCurrentPath()

  return (
    <Main className='route-error'>
      <title>{translate('notFound.title')}</title>
      <h1 className='route-error-title'>{translate('notFound.title')}</h1>
      <p className='route-error-message'>{translate('notFound.message')}</p>
      <code className='route-error-detail'>{path}</code>
      <TextLink href={paths.home}>{translate('notFound.toHome')}</TextLink>
    </Main>
  )
}
