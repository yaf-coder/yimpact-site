import type { ReactNode } from 'react';
import { asset } from '../lib/asset';
import type { Mentor, MentorContactRow } from '../types/db';

// A mentor with no photo gets the same neutral card the placeholder headshots use.
const NO_PHOTO = '/mentors/no-photo.svg';

interface MentorListProps {
  mentors: Mentor[];
  // The contact block for one mentor, or nothing on the public page.
  renderContact?: (mentor: Mentor) => ReactNode;
}

// Mentors one after another, down the page: the photo, then the name, title,
// organization and the full description, always open. When renderContact is
// given, the contact block sits in its own column on wide screens.
export function MentorList({ mentors, renderContact }: MentorListProps) {
  const columns = renderContact
    ? 'sm:grid-cols-[144px_minmax(0,1fr)] lg:grid-cols-[176px_minmax(0,1fr)_240px]'
    : 'sm:grid-cols-[144px_minmax(0,1fr)] lg:grid-cols-[176px_minmax(0,1fr)]';

  return (
    <ul className="divide-y divide-line border-y border-line">
      {mentors.map((mentor) => (
        <li key={mentor.id}>
          <article
            aria-labelledby={`mentor-${mentor.id}`}
            className={`grid gap-x-8 gap-y-5 py-8 ${columns}`}
          >
            <img
              src={asset(mentor.photo_url || NO_PHOTO)}
              alt={mentor.name}
              width={640}
              height={800}
              loading="lazy"
              className="aspect-[4/5] w-32 rounded-[4px] bg-ink-50 object-cover sm:w-full"
            />
            <div className="min-w-0">
              <h2 id={`mentor-${mentor.id}`} className="display-3">
                {mentor.name}
              </h2>
              {mentor.title ? <p className="mt-1 font-medium text-blue-700">{mentor.title}</p> : null}
              {mentor.affiliation ? <p className="mt-0.5 text-ink-500">{mentor.affiliation}</p> : null}
              {mentor.bio ? (
                <p className="mt-4 max-w-[64ch] text-[17px] leading-[1.65] text-ink-700">{mentor.bio}</p>
              ) : null}
            </div>
            {renderContact ? (
              <div className="min-w-0 sm:col-start-2 lg:col-start-auto">{renderContact(mentor)}</div>
            ) : null}
          </article>
        </li>
      ))}
    </ul>
  );
}

const linkClass =
  'text-blue-700 underline underline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';

// The gated details. Only an approved member's request returns them.
export function MentorContactList({ contact }: { contact: MentorContactRow }) {
  const rows: { label: string; value: ReactNode }[] = [];
  if (contact.email) {
    rows.push({
      label: 'Email',
      value: (
        <a href={`mailto:${contact.email}`} className={`${linkClass} select-all`}>
          {contact.email}
        </a>
      ),
    });
  }
  if (contact.phone) {
    rows.push({
      label: 'Phone',
      value: (
        <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className={linkClass}>
          {contact.phone}
        </a>
      ),
    });
  }
  if (contact.linkedin_url) {
    rows.push({
      label: 'LinkedIn',
      value: (
        <a href={contact.linkedin_url} target="_blank" rel="noreferrer" className={linkClass}>
          Profile
        </a>
      ),
    });
  }
  if (contact.booking_url) {
    rows.push({
      label: 'Book',
      value: (
        <a href={contact.booking_url} target="_blank" rel="noreferrer" className={linkClass}>
          Pick a time
        </a>
      ),
    });
  }

  if (rows.length === 0) {
    return <p className="text-sm text-ink-500">No contact details on file yet.</p>;
  }

  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-md bg-white/60 p-4 text-sm ring-1 ring-line">
      {rows.map((row) => (
        <div key={row.label} className="contents">
          <dt className="text-ink-500">{row.label}</dt>
          <dd className="min-w-0 break-words">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// What an unapproved reader sees in place of the details.
export function MentorContactLocked({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-md p-4 text-sm leading-[1.55] text-ink-500 ring-1 ring-line">{children}</p>
  );
}
