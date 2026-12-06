import { useEffect, useState } from 'react';
import { SHOWREEL_CHAPTERS, SHOWREEL_DURATION_SECONDS } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function formatTimecode(totalSeconds: number): string {
  const clamped = Math.max(0, Math.min(SHOWREEL_DURATION_SECONDS, Math.floor(totalSeconds)));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ShowreelModal({ isOpen, onClose }: ShowreelModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setIsPlaying(false);
      setCurrentTime(0);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.25 >= SHOWREEL_DURATION_SECONDS) {
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);

    return () => window.clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const activeChapter =
    SHOWREEL_CHAPTERS.find(
      (ch) => currentTime >= ch.startSeconds && currentTime < ch.endSeconds
    ) || SHOWREEL_CHAPTERS[0];

  const progressPercent = (currentTime / SHOWREEL_DURATION_SECONDS) * 100;

  return (
    <div
      id="reel-modal"
      className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md sm:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reel-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container border border-outline-variant rounded max-w-3xl w-full overflow-hidden flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span id="reel-modal-title" className="font-headline text-title-md text-on-surface block truncate">
              Flying Finch — 2025 Showreel
            </span>
          </div>
          <button
            id="close-reel-btn"
            type="button"
            onClick={onClose}
            aria-label="Close showreel"
            className="w-9 h-9 shrink-0 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="relative aspect-video bg-surface flex items-center justify-center overflow-hidden group">
          <div
            className={`w-full h-full transition-transform duration-media-hover ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
          >
            <ResilientImage
              src={activeChapter.image}
              alt={activeChapter.title}
              fallbackLabel={activeChapter.title}
              className="w-full h-full object-cover opacity-85"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/30 to-surface/20 pointer-events-none" />

          {!isPlaying && (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label="Play 4K master reel"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface/35 text-on-surface hover:bg-surface/20 transition-colors duration-state-change focus-visible:outline-none"
            >
              <span className="w-16 h-16 rounded-full border border-on-surface/70 bg-surface/60 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  smart_display
                </span>
              </span>
              <span className="font-label text-label-sm uppercase">
                01:42 · 4K Master Reel
              </span>
            </button>
          )}

          {isPlaying && (
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="border border-on-surface/40 bg-surface/70 px-3 py-1 font-label text-label-sm text-on-surface uppercase">
                {activeChapter.discipline}
              </span>
              <span className="font-label text-label-sm text-on-surface tabular-nums bg-surface/70 px-2.5 py-1 border border-outline-variant">
                {formatTimecode(currentTime)} / 01:42
              </span>
            </div>
          )}

          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-headline text-body-md text-on-surface truncate">
                  {activeChapter.title}
                </p>
                <p className="font-body text-label-lg text-on-surface-variant truncate">
                  {activeChapter.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
                className="shrink-0 w-10 h-10 border border-on-surface/50 bg-surface/70 text-on-surface flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={SHOWREEL_DURATION_SECONDS}
                step={0.5}
                value={currentTime}
                aria-label="Showreel timeline"
                onChange={(e) => setCurrentTime(Number(e.target.value))}
                className="w-full h-1.5 bg-outline-variant rounded-none appearance-none cursor-pointer accent-accent"
                style={{
                  background: `linear-gradient(to right, #B91C1C ${progressPercent}%, #27272A ${progressPercent}%)`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-3 bg-surface border-t border-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SHOWREEL_CHAPTERS.map((chapter) => {
            const isActive = activeChapter.id === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => {
                  setCurrentTime(chapter.startSeconds);
                  setIsPlaying(true);
                }}
                className={`text-left px-3 py-2 border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                  isActive
                    ? 'border-on-surface/60 bg-surface-container text-on-surface'
                    : 'border-outline-variant/60 bg-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
                }`}
              >
                <span className="block font-label text-label-sm tabular-nums text-on-surface-variant">
                  {chapter.timecode}
                </span>
                <span className="block font-body text-label-lg truncate mt-0.5">
                  {chapter.discipline}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
