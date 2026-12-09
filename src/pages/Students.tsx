import type { ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { ArrowRight } from 'lucide-react';
import { ChipDrawing, ConstitutionDrawing, ResearcherDrawing } from '../components/students/Drawings';
import { event } from '../content/event';
import { pathways } from '../content/pathways';
import { projectTypes, studentSteps } from '../content/students';
import type { ProjectType } from '../content/students';

const drawings: Record<ProjectType['id'], { Drawing: ComponentType<{ className?: string }>; width: string }> = {
  technical: { Drawing: ChipDrawing, width: 'max-w-[340px]' },
  policy: { Drawing: ConstitutionDrawing, width: 'max-w-[420px]' },
  research: { Drawing: ResearcherDrawing, width: 'max-w-[420px]' },
};

export function Students() {
  return (
    <Layout
      title="Students · Yale Impact Expo"
      description="The kinds of project Yale students bring to the Impact Expo, how the semester runs, and how to apply."
    >
      {/* The page title, large and centred on a pale blue wash, over the
          blue-to-red rule. */}
      <div className="soft-blue">
        <div className="wrap pb-10 pt-14 text-center md:pb-12 md:pt-20">
          <h1 className="font-serif text-[clamp(3.25rem,9vw,6rem)] font-bold leading-[0.95] tracking-[-0.015em] text-night">
            Students
          </h1>
          <p className="mx-auto mt-4 max-w-[52ch] text-lg leading-[1.55] text-ink-500 md:text-xl">
            Every Yale student is welcome, with any kind of project. Bring the fields you care about together.
          </p>
          <hr className="rule-blue-red mx-auto mt-10 w-full rounded-full" />
        </div>
      </div>

      {/* One band per kind of project: the drawing framed on one side, the
          question and three example cards on the other. The drawing
          alternates sides, and so does the pale blue wash. */}
      {projectTypes.map((type, index) => {
        const { Drawing, width } = drawings[type.id];
        const drawingLast = index % 2 === 1;
        return (
          <section
            key={type.id}
            aria-labelledby={`type-${type.id}`}
            className={index % 2 === 1 ? 'soft-blue' : undefined}
          >
            <div
              className={`wrap grid items-center gap-10 py-14 md:gap-14 md:py-20 ${
                drawingLast ? 'md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)]' : 'md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]'
              }`}
            >
              <div className={drawingLast ? 'md:order-2' : ''}>
                <div className="card-lift flex justify-center p-6 md:p-8">
                  <Drawing className={`w-full ${width}`} />
                </div>
              </div>
              <div>
                <h2 id={`type-${type.id}`} className="display-2">
                  {type.heading}
                </h2>
                <ul className="mt-7 grid gap-5 lg:grid-cols-3">
                  {type.examples.map((example) => (
                    <li key={example.name} className="card-lift grid content-start gap-1.5 p-5">
                      <span className="font-serif text-lg font-semibold leading-tight text-ink-900">{example.name}</span>
                      <span className="text-[14px] leading-[1.55] text-ink-500">{example.summary}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      {/* The semester, one numbered card per step, on the pale blue band. */}
      <section className="bg-blue-50" aria-labelledby="semester-heading">
        <div className="wrap py-14 md:py-20">
          <h2 id="semester-heading" className="display-2 mb-8">
            The semester
          </h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studentSteps.map((step, index) => (
              <li key={step.id} className="card-lift grid content-start gap-1 p-5">
                <span className="font-serif text-3xl font-semibold leading-none text-blue-500">{index + 1}</span>
                <span className="mt-2 font-bold">{step.name}</span>
                {step.summary ? <span className="text-[15px] leading-[1.55] text-ink-500">{step.summary}</span> : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="soft-blue" aria-labelledby="support-heading">
        <div className="wrap py-14 md:py-20">
          <h2 id="support-heading" className="display-2">
            Mentors and resources
          </h2>
          <p className="mb-8 mt-2 max-w-[60ch] text-lg leading-[1.55] text-ink-500">
            Teams get help from mentors and partners during the semester, and strong teams keep getting it after the
            Expo.
          </p>
          <ul className="grid gap-5 md:grid-cols-2">
            {pathways.map((pathway) => (
              <li key={pathway.id} className="card-lift grid content-start gap-1 p-5">
                <span className="font-serif text-lg font-semibold text-ink-900">{pathway.name}</span>
                <span className="text-[15px] leading-[1.55] text-ink-500">{pathway.summary}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The call to apply, on the night band. */}
      <section className="bg-night text-white" aria-labelledby="apply-heading">
        <div className="wrap py-16 text-center md:py-24">
          <h2 id="apply-heading" className="display-1 text-white">
            Ready to apply?
          </h2>
          <p className="mt-3 text-lg text-white/75">You don&rsquo;t need a team or any experience to get started.</p>
          <div className="mt-7 flex justify-center">
            <Link
              to="/signup"
              className="group inline-flex items-center gap-3 rounded-md border border-blue-500 bg-blue-700 px-12 py-5 text-xl font-bold text-white transition-colors duration-200 ease-out hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              Apply
              <ArrowRight
                aria-hidden="true"
                size={22}
                strokeWidth={2.4}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <p className="mt-6 text-white/75">
            Questions: <span className="select-all text-brand">{event.contactEmail}</span>
          </p>
        </div>
      </section>
    </Layout>
  );
}
