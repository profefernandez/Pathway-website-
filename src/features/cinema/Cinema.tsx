import { useEffect, useRef, useState } from 'react'
import { Clapperboard, Film, VolumeX } from 'lucide-react'
import { safeUrl, siteConfig, type SiteConfig } from '../../lib/config'

export function Cinema({ config = siteConfig }: { config?: SiteConfig }) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const [captionsFailed, setCaptionsFailed] = useState(false)
  const videoUrl = safeUrl(config.videoUrl, true)
  const captionsUrl = safeUrl(config.captionsUrl, true)
  const trackRef = useRef<HTMLTrackElement>(null)
  useEffect(() => {
    const track = trackRef.current
    const onError = () => setCaptionsFailed(true)
    const onLoad = () => setCaptionsFailed(false)
    track?.addEventListener('error', onError)
    track?.addEventListener('load', onLoad)
    return () => { track?.removeEventListener('error', onError); track?.removeEventListener('load', onLoad) }
  }, [captionsUrl, attempt])
  return <div className="cinema-feature">
    <div className="feature-heading"><span className="eyebrow">THE SCREENING ROOM</span><h2>A different view of what comes next.</h2><p>{videoUrl ? 'Settle in. Playback is always in your hands.' : 'The room is ready. The company film hasn’t arrived yet.'}</p></div>
    <div className="cinema-layout"><div className="screening-room">
      <div className="cinema-wall-light" />
      {videoUrl ? <div className="video-frame">
        <video key={attempt} controls playsInline preload="metadata" crossOrigin={captionsUrl ? 'anonymous' : undefined} poster={safeUrl(config.posterUrl, true) || undefined} aria-label="60 Watts of Clarity company video" onLoadedMetadata={() => setState('ready')} onError={() => setState('error')}>
          <source src={videoUrl} />
          {captionsUrl && <track ref={trackRef} kind="captions" src={captionsUrl} srcLang="en" label="English" default />}
          Your browser does not support embedded video. <a href={videoUrl}>Open the configured video</a>.
        </video>
        {state === 'loading' && <p className="video-status" role="status">Loading video metadata… You can continue the journey anytime.</p>}
        {state === 'error' && <div className="video-error" role="alert"><p>This video couldn’t be loaded. The rest of the campus is still open.</p><button className="button button-outline" onClick={() => { setState('loading'); setCaptionsFailed(false); setAttempt(attempt + 1) }}>Retry video</button></div>}
      </div> : <div className="empty-screen"><Clapperboard size={36} strokeWidth={1} aria-hidden="true" /><span className="eyebrow">YOUR STORY, ON SCREEN</span><h3>Something bright belongs here.</h3><p>Video placeholder · No company video supplied</p><span className="screen-rule" /></div>}
      <div className="cinema-seats" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <span key={i} />)}</div>
    </div><aside className="cinema-notes"><Film size={25} strokeWidth={1.4} aria-hidden="true" /><h3>A space for the bigger picture.</h3><p>{videoUrl ? 'This player uses the configured video source. Use its standard controls to pause, adjust volume, or enable supplied captions.' : 'This screening room will host an approved company introduction when one is supplied. No promotional film or company claims have been invented.'}</p><p><VolumeX size={14} aria-hidden="true" /> No autoplay with sound. Ever.</p><span className="pill">{videoUrl ? 'VIDEO CONFIGURED' : 'VIDEO NOT CONFIGURED'}</span>{videoUrl && !captionsUrl && <p className="notice">Captions not configured. Add an approved WebVTT caption file before publishing the video.</p>}{captionsFailed && <p role="alert" className="notice error-message">The captions couldn’t be loaded. Check the caption file and media host’s CORS configuration.</p>}</aside></div>
  </div>
}
