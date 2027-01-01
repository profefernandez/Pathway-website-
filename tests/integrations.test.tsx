import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AiLab } from '../src/features/ai-lab/AiLab'
import { agents, demoAgent } from '../src/features/ai-lab/agent-adapter'
import { Cinema } from '../src/features/cinema/Cinema'
import { Booking } from '../src/features/booking/Booking'
import { Services } from '../src/features/services/Services'
import { services } from '../src/content/services'
import { partners } from '../src/content/partners'
import { safeUrl, type SiteConfig } from '../src/lib/config'

const emptyConfig: SiteConfig = { videoUrl: '', captionsUrl: '', posterUrl: '', bookingUrl: '' }

describe('AI playground', () => {
  it('validates input, shows loading and an explicitly predetermined result', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    render(<AiLab />)
    await user.click(screen.getByRole('button', { name: 'Try the demo' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter between 1 and 600')
    await user.click(screen.getByRole('button', { name: 'Use example prompt' }))
    await user.click(screen.getByRole('button', { name: 'Try the demo' }))
    expect(screen.getByRole('button', { name: 'Preparing demo…' })).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent('No AI service')
    expect(await screen.findByText(agents[0].response)).toBeInTheDocument()
    expect(screen.getByText('PREDETERMINED DEMO RESPONSE')).toBeVisible()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('shows simulated failures and recovers after retry', async () => {
    const user = userEvent.setup()
    render(<AiLab />)
    await user.click(screen.getByRole('button', { name: 'Use example prompt' }))
    await user.click(screen.getByRole('checkbox', { name: 'Simulate an error' }))
    await user.click(screen.getByRole('button', { name: 'Try the demo' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Simulated demo error')
    await user.click(screen.getByRole('checkbox', { name: 'Simulate an error' }))
    await user.click(screen.getByRole('button', { name: 'Try the demo' }))
    expect(await screen.findByText(agents[0].response)).toBeVisible()
  })

  it('selects all agent categories and prevents stale results after switching', async () => {
    const user = userEvent.setup()
    render(<AiLab />)
    for (const agent of agents) {
      await user.click(screen.getByRole('button', { name: new RegExp(agent.name) }))
      await user.click(screen.getByRole('button', { name: 'Use example prompt' }))
      expect(screen.getByRole('textbox')).toHaveValue(agent.prompt)
    }
    expect(screen.queryByText('PREDETERMINED DEMO RESPONSE')).not.toBeInTheDocument()
  })

  it('validates adapter boundaries and aborts in-flight demo requests', async () => {
    const controller = new AbortController()
    await expect(demoAgent.run({ agentId: 'support', prompt: ' ', signal: controller.signal })).rejects.toThrow('between 1 and 600')
    await expect(demoAgent.run({ agentId: 'support', prompt: 'a'.repeat(601), signal: controller.signal })).rejects.toThrow()
    const pending = demoAgent.run({ agentId: 'support', prompt: 'Example', signal: controller.signal })
    controller.abort()
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' })
  })

  it('aborts adapter work when leaving the stop', async () => {
    const user = userEvent.setup()
    let signal: AbortSignal | undefined
    const { unmount } = render(<AiLab adapter={{ mode: 'demo', run: (request) => { signal = request.signal; return new Promise(() => {}) } }} />)
    await user.click(screen.getByRole('button', { name: 'Use example prompt' }))
    await user.click(screen.getByRole('button', { name: 'Try the demo' }))
    unmount()
    expect(signal?.aborted).toBe(true)
  })
})

describe('cinema', () => {
  it('honestly renders the unconfigured video state', () => {
    const { container } = render(<Cinema config={emptyConfig} />)
    expect(screen.getByText('Video placeholder · No company video supplied')).toBeInTheDocument()
    expect(container.querySelector('video')).toBeNull()
  })
  it('renders standard controls, captions, poster, loading, failure, and retry', async () => {
    const user = userEvent.setup()
    const { container } = render(<Cinema config={{ ...emptyConfig, videoUrl: '/media/film.mp4', captionsUrl: '/media/film.vtt', posterUrl: '/media/poster.webp' }} />)
    const video = container.querySelector('video')!
    expect(video).toHaveAttribute('controls')
    expect(video).not.toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('poster', '/media/poster.webp')
    expect(container.querySelector('track')).toHaveAttribute('kind', 'captions')
    fireEvent.error(container.querySelector('track')!)
    expect(screen.getByRole('alert')).toHaveTextContent('captions couldn’t be loaded')
    fireEvent.load(container.querySelector('track')!)
    expect(screen.getByRole('status')).toHaveTextContent('Loading video')
    fireEvent.loadedMetadata(video)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    fireEvent.error(video)
    expect(screen.getByRole('alert')).toHaveTextContent('couldn’t be loaded')
    await user.click(screen.getByRole('button', { name: 'Retry video' }))
    expect(screen.getByRole('status')).toHaveTextContent('Loading video')
  })
  it('does not require video-host CORS when captions are unconfigured', () => {
    const { container } = render(<Cinema config={{ ...emptyConfig, videoUrl: 'https://example.com/film.mp4' }} />)
    expect(container.querySelector('video')).not.toHaveAttribute('crossorigin')
    expect(screen.getByText(/Captions not configured/)).toBeInTheDocument()
  })
})

describe('services and booking', () => {
  it('renders editable service categories, outcomes, detail, and next actions', async () => {
    const user = userEvent.setup()
    const onBook = vi.fn()
    render(<Services onBook={onBook} />)
    for (const service of services) {
      expect(screen.getByRole('heading', { name: service.title })).toBeInTheDocument()
      expect(screen.getByText(service.outcome)).toBeInTheDocument()
    }
    await user.click(screen.getByText('Explore ai strategy'))
    expect(screen.getByText(services[0].detail)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Discuss ai strategy' }))
    expect(onBook).toHaveBeenCalledOnce()
  })
  it('renders only labeled reserved partner spaces and cannot pretend to book', () => {
    render(<Booking bookingUrl="" onServices={() => {}} />)
    expect(screen.getByRole('button', { name: 'Booking not configured' })).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent('No appointment')
    expect(screen.queryByRole('link', { name: 'Book a conversation' })).not.toBeInTheDocument()
    for (const partner of partners) expect(screen.getByRole('heading', { name: partner.name })).toBeInTheDocument()
    expect(screen.getAllByText('PLACEHOLDER · NOT A PARTNER')).toHaveLength(partners.length)
  })
  it('uses the configured HTTPS booking destination without claiming a booking', () => {
    render(<Booking bookingUrl="https://example.com/book" onServices={() => {}} />)
    const link = screen.getByRole('link', { name: 'Book a conversation' })
    expect(link).toHaveAttribute('href', 'https://example.com/book')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByText(/only confirmed there/)).toBeVisible()
  })
})

describe('configuration URL validation', () => {
  it.each(['javascript:alert(1)', 'http://example.com', '//example.com', '/\\example.com', 'data:text/html,test', ''])('rejects unsafe external URL %s', (value) => {
    expect(safeUrl(value)).toBe('')
    expect(safeUrl(value, true)).toBe('')
  })
  it('allows HTTPS and same-origin media only when requested', () => {
    expect(safeUrl('https://example.com/video.mp4')).toBe('https://example.com/video.mp4')
    expect(safeUrl('/media/video.mp4', true)).toBe('/media/video.mp4')
    expect(safeUrl('/media/video.mp4')).toBe('')
  })
})
