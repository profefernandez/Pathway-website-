import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from '../src/app/App'
import { stops, stopFromHash } from '../src/content/journey-stops'

vi.mock('../src/experience/Experience', () => ({
  default: ({ current, reducedMotion, onUnavailable }: { current: string; reducedMotion: boolean; onUnavailable: () => void }) => <div data-testid="scene" data-current={current} data-reduced-motion={String(reducedMotion)}><button onClick={onUnavailable}>Simulate context loss</button></div>,
}))

describe('journey navigation', () => {
  it('follows the route, updates progress and focus, and allows direct service access', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByRole('button', { name: 'Previous stop' })).toBeDisabled()
    await user.click(screen.getByRole('link', { name: 'Start the journey' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Good ideas deserve')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
    expect(screen.getByRole('progressbar', { name: 'Stops visited' })).toHaveAttribute('value', '2')
    await user.click(screen.getByRole('button', { name: 'Next stop' }))
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Previous stop' }))
    expect(window.location.hash).toBe('#cinema')
    await user.click(screen.getByRole('link', { name: 'Just here for the services?' }))
    expect(screen.getByRole('heading', { name: 'AI strategy' })).toBeInTheDocument()
    const nav = within(screen.getByRole('navigation', { name: 'Journey stops' }))
    for (const stop of stops) expect(nav.getByRole('link', { name: new RegExp(stop.short) })).toHaveAttribute('href', `#${stop.id}`)
  })

  it('opens the mobile menu and supports keyboard navigation', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Open journey menu' }))
    expect(screen.getByRole('button', { name: 'Close journey menu' })).toHaveAttribute('aria-expanded', 'true')
    screen.getByRole('link', { name: /AI challenge/ }).focus()
    await user.keyboard('{Enter}')
    expect(window.location.hash).toBe('#quiz')
    expect(screen.getByRole('button', { name: 'Open journey menu' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
  })

  it('retains the selected stop when opening its content or skipping the scene', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '/#arcade')
    render(<App />)
    await user.click(screen.getByRole('link', { name: 'Explore this stop' }))
    expect(window.location.hash).toBe('#arcade')
    expect(screen.getByRole('region', { name: 'Model arcade details' })).toHaveFocus()
    await user.click(screen.getByRole('link', { name: 'Skip to stop content' }))
    expect(window.location.hash).toBe('#arcade')
  })

  it('provides all stops and content in the simplified view', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Simplified view' }))
    expect(screen.getByRole('button', { name: 'Switch to 3D' })).toHaveAttribute('aria-pressed', 'true')
    for (const stop of stops) expect(screen.getByRole('button', { name: `Visit ${stop.short}` })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Visit Partners & booking' }))
    expect(screen.getByRole('button', { name: 'Booking not configured' })).toBeDisabled()
    expect(screen.queryByTestId('scene')).not.toBeInTheDocument()
  })

  it('falls back after WebGL context loss without hiding essential content', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(await screen.findByRole('button', { name: 'Simulate context loss' }))
    expect(screen.getByRole('status')).toHaveTextContent('3D is unavailable')
    expect(screen.getByRole('button', { name: 'Visit Welcome' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Visit Cinema' }))
    expect(screen.getByText('Video placeholder · No company video supplied')).toBeInTheDocument()
  })

  it('respects reduced motion and hash changes such as browser history', async () => {
    vi.mocked(window.matchMedia).mockImplementation((query) => ({ matches: true, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() }) as unknown as MediaQueryList)
    render(<App />)
    expect(await screen.findByTestId('scene')).toHaveAttribute('data-reduced-motion', 'true')
    window.history.replaceState(null, '', '/#services')
    fireEvent(window, new HashChangeEvent('hashchange'))
    await waitFor(() => expect(screen.getByRole('heading', { name: 'AI strategy' })).toBeInTheDocument())
    expect(screen.getByTestId('scene')).toHaveAttribute('data-current', 'services')
    expect(stopFromHash('#unknown')).toBe('welcome')
  })
})
