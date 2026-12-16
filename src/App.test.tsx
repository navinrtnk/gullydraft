import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('opens on Matchup with the league name and season', () => {
  render(<App />)

  const header = within(screen.getByRole('banner'))
  expect(header.getByText('GullyDraft')).toBeVisible()
  expect(header.getByText('IPL 2027 season')).toBeVisible()
  expect(header.getByRole('heading', { level: 1, name: 'Matchup' })).toBeVisible()
  expect(screen.getByRole('button', { current: 'page' })).toHaveAccessibleName('Matchup')
})

test('switches the heading, content and active button together', () => {
  render(<App />)

  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  const pages = [
    ['My Team', 'Your squad'],
    ['Players', 'Player pool'],
    ['Fixtures', 'Season schedule'],
    ['League', 'League standings'],
    ['Matchup', 'Waiting for the draft'],
  ] as const

  expect(nav.getAllByRole('button')).toHaveLength(pages.length)

  for (const [page, title] of pages) {
    fireEvent.click(nav.getByRole('button', { name: page }))

    expect(nav.getByRole('button', { current: 'page' })).toHaveAccessibleName(page)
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
  render(<App />)

  const term = screen.getByText(label, { selector: 'dt' })
  const definition = term.nextElementSibling

  expect(definition).toHaveRole('definition')
  expect(definition?.textContent).toBe(value)
})
