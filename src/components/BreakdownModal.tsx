import { useEffect, useState } from 'react';
import type { ServiceItem } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface BreakdownModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

export function BreakdownModal({ service, onClose, onInquire }: BreakdownModalProps) {
  const [splitPercent, setSplitPercent] = useState(50);

  useEffect(() => {
    if (!service) return;
    setSplitPercent(50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md sm:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="breakdown-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container border border-outline-variant rounded max-w-3xl w-full max-h-[92vh] overflow-y-auto flex flex-col">
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4">
          <div>
            <span className="font-label text-label-sm text-on-surface-variant uppercase block">
              Frame Breakdown · {service.pipeline}
            </span>
            <h3 id="breakdown-modal-title" className="font-headline text-headline-sm text-on-surface mt-0.5">
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close frame breakdown"
            className="w-9 h-9 shrink-0 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Interactive Before / After Comparison */}
        <div className="relative aspect-video bg-surface overflow-hidden select-none">
          {/* After (Base Full Layer) */}
          <ResilientImage
            src={service.compareAfterImage}
            alt={service.afterLabel}
            fallbackLabel={service.afterLabel}
            className="w-full h-full object-cover"
          />

          {/* Before (Clipped Layer) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <ResilientImage
              src={service.compareBeforeImage}
              alt={service.beforeLabel}
              fallbackLabel={service.beforeLabel}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Divider Line */}
          <div
            className="absolute top-0 bottom-0 w-px bg-primary/90 pointer-events-none"
            style={{ left: `${splitPercent}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-primary bg-surface/90 text-on-surface flex items-center justify-center">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                code
              </span>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 pointer-events-none">
            <span className="border border-on-surface/40 bg-surface/75 px-2.5 py-1 font-label text-label-sm text-on-surface uppercase">
              Before · {service.beforeLabel}
            </span>
          </div>
          <div className="absolute top-4 right-4 pointer-events-none">
            <span className="border border-on-surface/40 bg-surface/75 px-2.5 py-1 font-label text-label-sm text-on-surface uppercase">
              After · {service.afterLabel}
            </span>
          </div>

          {/* Interactive Range Overlay */}
          <input
            type="range"
            min={5}
            max={95}
            value={splitPercent}
            aria-label="Before and after comparison wipe"
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>

        <div className="px-6 py-2 bg-surface border-b border-outline-variant flex items-center justify-between text-on-surface-variant font-label text-label-sm">
          <span>Drag across frame to compare</span>
          <span className="tabular-nums">Split {splitPercent}% / {100 - splitPercent}%</span>
        </div>

        <div className="p-6 flex flex-col gap-6">
          <p className="font-body text-body-md text-on-surface-variant">{service.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-outline-variant">
            <div>
              <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-2">
                Deliverables
              </span>
              <ul className="space-y-1.5 font-body text-body-md text-on-surface">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-1">
                  Typical Turnaround
                </span>
                <p className="font-body text-body-md text-on-surface tabular-nums">
                  {service.turnaround}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onInquire(service.title);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 border border-on-surface/60 bg-primary text-on-primary px-5 py-3 font-label text-label-sm uppercase hover:bg-surface hover:text-on-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <span>Inquire about {service.title}</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  north_east
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
