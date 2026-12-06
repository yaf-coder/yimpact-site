import type { ReactNode } from 'react';

export type SectionTone = 'light' | 'plain' | 'tint' | 'dark';

interface SectionProps {
  id?: string;
  heading?: string;
  children: ReactNode;
  className?: string;
  // light: the cream page, with a rule above. plain: the cream page with no
  // rule, for a band that follows a coloured one. tint: pale blue. dark: the
  // night band, with cream text. The home page alternates them.
  tone?: SectionTone;
}

const toneClasses: Record<SectionTone, string> = {
  light: 'border-t border-line',
  plain: '',
  tint: 'bg-blue-50',
  dark: 'bg-night text-white',
};

// A band of the page: a heading, then the content.
export function Section({ id, heading, children, className = '', tone = 'light' }: SectionProps) {
  return (
    <section id={id} className={`${toneClasses[tone]} ${className}`}>
      <div className="wrap py-14 md:py-16">
        {heading ? <h2 className={`display-2 mb-6 ${tone === 'dark' ? 'text-white' : ''}`}>{heading}</h2> : null}
        {children}
      </div>
    </section>
  );
}
