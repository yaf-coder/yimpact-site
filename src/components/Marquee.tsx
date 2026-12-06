import { Fragment } from 'react';

interface MarqueeProps {
  items: string[];
  label: string;
  className?: string;
}

// A moving banner of short items. The track is drawn twice so the loop is
// seamless; the copy is hidden from screen readers, which get the list once.
export function Marquee({ items, label, className = '' }: MarqueeProps) {
  const run = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <Fragment key={item}>
          <li className="whitespace-nowrap px-6 font-serif text-xl font-semibold tracking-wide md:text-2xl">{item}</li>
          <li aria-hidden="true" className="text-lg opacity-60">
            ✦
          </li>
        </Fragment>
      ))}
    </ul>
  );

  return (
    <div className={`marquee py-4 ${className}`} role="region" aria-label={label}>
      <div className="marquee-track">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
