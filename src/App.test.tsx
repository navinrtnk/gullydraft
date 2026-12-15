import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('shows the IPL Fantasy heading and season', () => {
  render(<App />)

  expect(screen.getByRole('heading', { level: 1, name: 'IPL Fantasy' })).toBeVisible()
  expect(screen.getByText('2027 season')).toBeVisible()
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
