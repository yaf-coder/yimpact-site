import { useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, BrainCircuit, Earth, GraduationCap, HandCoins, HeartPulse, Landmark, Leaf, Scale, X } from 'lucide-react';
import type { Track } from '../types/content';

// One line icon per track, keyed by the track's id in content/tracks.ts.
const icons: Record<string, LucideIcon> = {
  'ai-for-humanity': BrainCircuit,
  'justice-and-equity': Scale,
  'climate-and-sustainability': Leaf,
  'health-and-wellbeing': HeartPulse,
  'education-and-opportunity': GraduationCap,
  'civic-and-new-haven': Landmark,
  'global-impact': Earth,
  'social-enterprise-and-finance': HandCoins,
};

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700';

// The tracks as a grid of icon cards. A card opens a dialog with the track's
// focus and example projects.
export function TrackGrid({ tracks }: { tracks: Track[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Track | null>(null);

  function show(track: Track) {
    setOpen(track);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  const OpenIcon = open ? (icons[open.id] ?? Earth) : Earth;

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {tracks.map((track) => {
          const Icon = icons[track.id] ?? Earth;
          return (
            <li key={track.id}>
              <button
                type="button"
                onClick={() => show(track)}
                aria-haspopup="dialog"
                className={`card-lift card-lift-hover group flex h-full w-full flex-col items-start gap-4 p-5 text-left ${focusRing}`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-blue-700">
                  <Icon aria-hidden="true" size={24} strokeWidth={1.6} />
                </span>
                <span className="font-serif text-xl font-semibold leading-tight text-ink-900">{track.name}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm text-blue-700">
                  Learn more
                  <ArrowRight
                    aria-hidden="true"
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="track-dialog-title"
        onClose={() => setOpen(null)}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog itself.
          if (event.target === event.currentTarget) close();
        }}
        className="track-dialog m-auto w-[min(92vw,520px)] rounded-lg bg-white p-0 text-ink-900 shadow-2xl"
      >
        {open ? (
          <div className="p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-blue-700">
                <OpenIcon aria-hidden="true" size={28} strokeWidth={1.6} />
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className={`rounded p-1 text-ink-500 hover:text-ink-900 ${focusRing}`}
              >
                <X aria-hidden="true" size={22} />
              </button>
            </div>
            <h3 id="track-dialog-title" className="display-3 mt-4 text-[1.75rem]">
              {open.name}
            </h3>
            <p className="mt-2 leading-[1.6] text-ink-700">{open.focus}</p>
            <h4 className="label mt-6 font-bold uppercase tracking-wider text-ink-400">Example projects</h4>
            <p className="mt-1 leading-[1.6] text-ink-700">{open.examples}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
