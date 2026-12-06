import type { ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Section } from '../components/ui/Section';
import { buttonClassNames } from '../components/ui/Button';
import { LitGlobe } from '../components/globe/LitGlobe';
import { TrackGrid } from '../components/TrackGrid';
import { Marquee } from '../components/Marquee';
import { ChipDrawing, ConstitutionDrawing, ResearcherDrawing } from '../components/students/Drawings';
import { event } from '../content/event';
import { domainLabels, domainOrder } from '../content/sponsors';
import { organizers } from '../content/organizers';
import { tracks } from '../content/tracks';
import { faq } from '../content/faq';
import { projectTypes } from '../content/students';
import type { ProjectType } from '../content/students';
import { asset } from '../lib/asset';
import type { OrganizerRank } from '../types/content';

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
const textLink = `text-blue-700 underline ${focusRing} focus-visible:outline-blue-700`;

const rankOrder: Record<OrganizerRank, number> = { director: 0, chair: 1, board: 2, executive: 3, team: 4 };

// "corporate, government, ... and healthcare"
const fieldNames = domainOrder.map((domain) => domainLabels[domain].toLowerCase());
const fieldList = `${fieldNames.slice(0, -1).join(', ')} and ${fieldNames[fieldNames.length - 1]}`;

// The photo behind "What is impex?". Drop a landscape image at this path in
// public/; until it exists the band shows its blue gradient alone.
const whatIsPhoto = asset('/photos/what-is.jpg');

// Each drawing's width, in step with the Students page's proportions.
const kindDrawings: Record<ProjectType['id'], { Drawing: ComponentType<{ className?: string }>; width: string }> = {
  technical: { Drawing: ChipDrawing, width: 'max-w-[128px]' },
  policy: { Drawing: ConstitutionDrawing, width: 'max-w-[160px]' },
  research: { Drawing: ResearcherDrawing, width: 'max-w-[160px]' },
};

export function Home() {
  const everyone = [...organizers].sort((a, b) => rankOrder[a.rank] - rankOrder[b.rank]);

  return (
    <Layout title="Yale Impact Expo" description={event.tagline}>
      {/* The title screen, on the night band. On wide screens the copy sits
          on the left and the lit globe on the right, its glow spilling back
          behind the copy. On narrow screens the globe is centred and draws
          the title around itself, so the heading below is kept for screen
          readers only. */}
      <section className="bg-night text-white">
        <div className="wrap pb-12 pt-4 md:pb-16 md:pt-8">
          <div className="flex flex-col items-center gap-5 text-center md:grid md:grid-cols-1 md:items-stretch md:text-left">
            <div className="contents md:relative md:z-10 md:col-start-1 md:row-start-1 md:flex md:w-[48%] md:flex-col md:items-start md:justify-center md:gap-7 md:self-center md:py-12">
              <h1 className="hero-title max-md:sr-only">
                <span className="hero-the">
                  The <img src={asset('/brand/yale-wordmark.png')} alt="Yale" width={900} height={388} />
                </span>
                <span className="hero-main">Impact Expo</span>
              </h1>
              {/* The lead: what students get. The tagline follows, quieter. */}
              <div className="order-2 max-w-[42ch] md:order-none md:max-w-[440px]">
                <p className="text-xl font-semibold leading-[1.4] text-white md:text-2xl">
                  Every participant&rsquo;s r&eacute;sum&eacute; goes to recruiters from tech, law, government, finance,
                  healthcare and more.
                </p>
                <p className="mt-3 leading-[1.55] text-white/70">{event.tagline}</p>
              </div>
              <div className="order-3 flex flex-wrap items-center justify-center gap-4 md:order-none md:justify-start">
                <Link
                  to="/signup"
                  className={`group inline-flex items-center gap-2.5 rounded-md bg-brand px-9 py-4 text-lg font-bold text-night shadow-[0_0_40px_rgba(227,175,100,0.45)] transition-colors duration-200 ease-out hover:bg-[#ecc285] ${focusRing} focus-visible:outline-brand`}
                >
                  Apply now
                  <ArrowRight
                    aria-hidden="true"
                    size={20}
                    strokeWidth={2.4}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  to="/sponsors"
                  className={`${buttonClassNames('secondary')} border-white/60 bg-transparent text-white hover:border-white hover:bg-white/10 focus-visible:outline-brand`}
                >
                  For partners
                </Link>
              </div>
              <p className="order-4 font-serif text-2xl font-semibold tracking-wide text-brand md:order-none md:text-3xl">
                {event.expoDate}
              </p>
            </div>
            <LitGlobe
              tone="dark"
              className="order-1 h-[min(74svh,740px)] w-full md:order-none md:col-start-1 md:row-start-1 md:h-auto md:min-h-[min(78svh,720px)]"
            />
          </div>
        </div>
      </section>

      {/* What is impex: a photo under a blue gradient, the question large on
          the left and the answer boxed on the right. */}
      <section
        aria-labelledby="what-heading"
        className="bg-blue-700 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(100deg, rgba(38,66,139,0.94) 0%, rgba(81,106,200,0.72) 48%, rgba(10,17,48,0.6) 100%), url(${whatIsPhoto})`,
        }}
      >
        <div className="wrap grid items-center gap-8 py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 md:py-24">
          <h2
            id="what-heading"
            className="font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[0.98] text-white [text-wrap:balance]"
          >
            What is impex?
          </h2>
          <div className="rounded-lg bg-night/92 p-8 text-center shadow-2xl ring-1 ring-white/10 md:p-11">
            <div className="mx-auto max-w-[56ch] space-y-4 text-[17px] leading-[1.65] text-white/85">
              <p>{event.mission}</p>
              <p>
                You don&rsquo;t need a full solution; you need an idea and the evidence to back up why it would work.
                Bring something good, and we&rsquo;ll help you make it real.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section heading="Tracks" tone="plain">
        <p className="-mt-2 mb-8 max-w-[60ch] text-lg text-ink-500">
          Eight broad areas that shape judging, mentorship and partner matching. Pick a card to see what fits.
        </p>
        <TrackGrid tracks={tracks} />
      </Section>

      {/* Partners, when and where, and the kinds of project: copy beside a
          date badge, an offset box, a row of three cards, then the partner
          fields scrolling past on a gold strip. */}
      <section aria-labelledby="partners-heading" className="bg-blue-50">
        <div className="wrap py-14 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h2 id="partners-heading" className="display-2">
                Partners
              </h2>
              <p className="mt-4 max-w-[54ch] text-lg text-ink-500">
                Partners come from {fieldList}. We are confirming them for 2027.
              </p>
              <p className="mt-5">
                <Link to="/sponsors" className={textLink}>
                  Become a partner
                </Link>
              </p>
            </div>
            <div className="mx-auto grid h-52 w-52 place-items-center rounded-full bg-night text-center shadow-[0_0_60px_rgba(227,175,100,0.35)] ring-4 ring-brand/70 md:h-60 md:w-60">
              <p className="font-serif leading-tight text-white">
                <span className="block text-sm uppercase tracking-[0.2em] text-white/70">Expo weekend</span>
                <span className="mt-1 block text-3xl font-semibold text-brand">{event.expoDate.split(',')[0]}</span>
                <span className="block text-2xl">{event.expoDate.split(',')[1]?.trim()}</span>
              </p>
            </div>
          </div>

          <div className="card-lift mt-10 p-6 md:ml-[16%] md:mr-[20%] md:mt-4 md:p-8">
            <h3 className="display-3">When and where</h3>
            <dl className="mt-4 border-t border-line">
              {[
                { term: 'Expo weekend', value: event.expoDate },
                { term: 'Where', value: `${event.venueName}, ${event.venueAddress}` },
              ].map((row) => (
                <div
                  key={row.term}
                  className="grid gap-0.5 border-b border-line py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-7"
                >
                  <dt className="text-ink-400">{row.term}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <h3 className="display-3 mt-16">What you can bring</h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {projectTypes.map((type) => {
              const { Drawing, width } = kindDrawings[type.id];
              return (
                <li key={type.id}>
                  <Link
                    to="/students"
                    className={`card-lift card-lift-hover flex h-full flex-col gap-5 p-6 ${focusRing} focus-visible:outline-blue-700`}
                  >
                    <div className={`mx-auto w-full ${width}`}>
                      <Drawing />
                    </div>
                    <span className="font-serif text-xl font-semibold leading-snug text-ink-900">{type.heading}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <Marquee
          label="Fields our partners come from"
          items={domainOrder.map((domain) => domainLabels[domain])}
          className="bg-brand text-night"
        />
      </section>

      <Section heading="Team" tone="plain">
        <p className="max-w-[70ch] leading-[2] text-ink-400">
          {everyone.map((organizer, index) => (
            <span key={organizer.id}>
              <span className="whitespace-nowrap text-ink-500">
                <b className="font-medium text-ink-900">{organizer.name}</b> {organizer.role}
              </span>
              {index < everyone.length - 1 ? ' · ' : null}
            </span>
          ))}
        </p>
        <p className="mt-5">
          <Link to="/team" className={textLink}>
            Meet the team
          </Link>
        </p>
      </Section>

      <Section heading="FAQs" tone="dark">
        <div className="faq faq-dark border-t border-white/15">
          {faq.map((item) => (
            <details key={item.id} className="border-b border-white/15">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg text-white ${focusRing} focus-visible:outline-brand`}
              >
                {item.question}
              </summary>
              <p className="mb-5 max-w-[64ch] text-[15px] leading-[1.6] text-white/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section heading="Contact" tone="plain">
        <dl className="border-t border-line">
          {[
            { term: 'Students', value: event.contactEmail },
            { term: 'Partners', value: event.sponsorEmail },
          ].map((row) => (
            <div key={row.term} className="grid gap-0.5 border-b border-line py-3.5 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-7">
              <dt className="text-ink-400">{row.term}</dt>
              <dd className="select-all text-blue-700">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </Layout>
  );
}
