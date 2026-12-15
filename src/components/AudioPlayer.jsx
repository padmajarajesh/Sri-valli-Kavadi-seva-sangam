import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, Volume1, VolumeX, Minimize2, Music } from 'lucide-react';
import { KAVASAM_AUDIO } from '../data/siteContent.js';
import velIcon from '../assets/icons/vel-icon.png';
import './AudioPlayer.css';

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
};

/**
 * Global Kandha Sashti Kavasam player, fixed at the bottom-left of every page.
 * Rendered once in the root layout, so a single <audio> element persists across
 * route changes and playback is never interrupted by navigation.
 * Playback only starts when the visitor presses Play (no autoplay).
 */
export default function AudioPlayer() {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('loading'); // loading | ready | missing
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const available = status !== 'missing';

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !available) return;
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false)); // e.g. file missing or blocked
    } else {
      audio.pause();
    }
  }, [available]);

  const seek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Number(e.target.value);
    setCurrent(audio.currentTime);
  };

  const changeVolume = (e) => {
    const v = Number(e.target.value);
    setVolume(v);
    setMuted(v === 0);
  };

  const progress = duration ? (current / duration) * 100 : 0;
  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const playLabel = playing ? 'Pause Kandha Sashti Kavasam' : 'Play Kandha Sashti Kavasam';

  return (
    <aside
      className={`audio-player${expanded ? ' is-expanded' : ''}${playing ? ' is-playing' : ''}`}
      aria-label="Kandha Sashti Kavasam audio player"
    >
      <audio
        ref={audioRef}
        src={KAVASAM_AUDIO.src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          setStatus('ready');
        }}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setStatus('missing');
          setPlaying(false);
        }}
      />

      {/* ---------- Collapsed: compact pill ---------- */}
      {!expanded && (
        <div className="audio-player__pill">
          <button
            type="button"
            className="audio-player__open"
            onClick={() => setExpanded(true)}
            aria-label="Open Kandha Sashti Kavasam player"
            aria-expanded="false"
          >
            <span className="audio-player__emblem">
              <img src={velIcon} alt="" width="96" height="96" />
            </span>
            <span className="audio-player__pill-text">
              <span className="audio-player__pill-title">Kandha Sashti Kavasam</span>
              <span className="audio-player__pill-sub">
                {!available ? 'Audio not yet added' : playing ? `Playing · ${formatTime(current)}` : 'Tap to listen'}
              </span>
            </span>
          </button>
          <button
            type="button"
            className="audio-player__play audio-player__play--small"
            onClick={togglePlay}
            disabled={!available}
            aria-label={playLabel}
          >
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
        </div>
      )}

      {/* ---------- Expanded: full controls ---------- */}
      {expanded && (
        <div className="audio-player__panel">
          <div className="audio-player__head">
            <span className="audio-player__emblem audio-player__emblem--large">
              <img src={velIcon} alt="" width="96" height="96" />
            </span>
            <div className="audio-player__titles">
              <p className="audio-player__title">{KAVASAM_AUDIO.title}</p>
              <p className="audio-player__subtitle">{KAVASAM_AUDIO.subtitle}</p>
            </div>
            <button
              type="button"
              className="audio-player__icon-btn"
              onClick={() => setExpanded(false)}
              aria-label="Minimise player"
              aria-expanded="true"
            >
              <Minimize2 size={18} aria-hidden="true" />
            </button>
          </div>

          {!available ? (
            <p className="audio-player__missing" role="status">
              <Music size={16} aria-hidden="true" />
              Audio file not yet added.
            </p>
          ) : (
            <>
              <input
                type="range"
                className="audio-player__range audio-player__progress"
                min="0"
                max={duration || 0}
                step="0.1"
                value={Math.min(current, duration || 0)}
                onChange={seek}
                disabled={!duration}
                style={{ '--fill': `${progress}%` }}
                aria-label="Seek"
                aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
              />
              <div className="audio-player__times">
                <span>{formatTime(current)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </>
          )}

          <div className="audio-player__controls">
            <button
              type="button"
              className="audio-player__play"
              onClick={togglePlay}
              disabled={!available}
              aria-label={playLabel}
            >
              {playing ? <Pause size={22} aria-hidden="true" /> : <Play size={22} aria-hidden="true" />}
            </button>

            <div className="audio-player__volume">
              <button
                type="button"
                className="audio-player__icon-btn"
                onClick={() => setMuted((m) => !m)}
                disabled={!available}
                aria-label={muted ? 'Unmute' : 'Mute'}
              >
                <VolumeIcon size={18} aria-hidden="true" />
              </button>
              <input
                type="range"
                className="audio-player__range"
                min="0"
                max="1"
                step="0.05"
                value={muted ? 0 : volume}
                onChange={changeVolume}
                disabled={!available}
                style={{ '--fill': `${(muted ? 0 : volume) * 100}%` }}
                aria-label="Volume"
              />
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
