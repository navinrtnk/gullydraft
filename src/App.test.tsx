import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from './App'

function renderApp(path = '/matchup') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

test('opens on Matchup with the league name and season', () => {
  renderApp()

  const header = within(screen.getByRole('banner'))
  expect(header.getByText('GullyDraft')).toBeVisible()
  expect(header.getByText('IPL 2027 season')).toBeVisible()
  expect(header.getByRole('heading', { level: 1, name: 'Matchup' })).toBeVisible()
  expect(screen.getByRole('link', { current: 'page' })).toHaveAccessibleName('Matchup')
})

test('switches the heading, content and active link together', () => {
  renderApp()

  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  const pages = [
    ['My Team', 'Your squad'],
    ['Players', 'Player pool'],
    ['Fixtures', 'Season schedule'],
    ['League', 'League standings'],
    ['Matchup', 'Waiting for the draft'],
  ] as const

  expect(nav.getAllByRole('link')).toHaveLength(pages.length)

  for (const [page, title] of pages) {
    fireEvent.click(nav.getByRole('link', { name: page }))

    expect(nav.getByRole('link', { current: 'page' })).toHaveAccessibleName(page)
    expect(screen.getByRole('heading', { level: 1, name: page })).toBeVisible()
    expect(within(screen.getByRole('main')).getByRole('heading', { name: title })).toBeVisible()
  }
})

test.each([
  ['Managers', '8'],
  ['Squad size', '12'],
  ['Starters', '8'],
  ['Bench', '4'],
])('shows %s as %s', (label, value) => {
  renderApp()

  const term = screen.getByText(label, { selector: 'dt' })
  const definition = term.nextElementSibling

  expect(definition).toHaveRole('definition')
  expect(definition?.textContent).toBe(value)
})

test('redirects the root URL to Matchup', async () => {
  renderApp('/')

  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'Matchup',
    }),
  ).toBeVisible()

  expect(screen.getByRole('link', { current: 'page' }))
    .toHaveAttribute('href', '/matchup')
})

test.each([
  ['/matchup', 'Matchup'],
  ['/my-team', 'My Team'],
  ['/players', 'Players'],
  ['/fixtures', 'Fixtures'],
  ['/league', 'League'],
  ['/players/?sort=name', 'Players'],
])('opens %s directly', (path, label) => {
  renderApp(path)

  expect(screen.getByRole('heading', { level: 1, name: label }))
    .toBeVisible()

  expect(screen.getByRole('link', { current: 'page' }))
    .toHaveAccessibleName(label)
})

test.each([
  '/missing',
  '/players/unknown',
])('recovers from %s', async path => {
  renderApp(path)

  expect(screen.getByRole('heading', {
    level: 1,
    name: '404',
  })).toBeVisible()

  expect(screen.getByRole('heading', {
    name: 'Page not found',
  })).toBeVisible()

  expect(screen.queryByRole('link', { current: 'page' }))
    .not.toBeInTheDocument()

  fireEvent.click(
    screen.getByRole('link', { name: 'Back to Matchup' }),
  )

  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'Matchup',
    }),
  ).toBeVisible()
})
