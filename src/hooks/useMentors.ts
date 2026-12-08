import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/useAuth';
import type { Mentor, MentorContactRow, MentorRow } from '../types/db';
import type { LoadStatus } from './usePosts';

// The public half. Every reader can read these columns.
const publicColumns = 'id,name,title,affiliation,bio,photo_url,sort_order';

// The gated half. A reader with no session holds no privilege on
// mentor_contacts, so the request answers 401. Ask for the embed only when
// there is a session, then let Row Level Security decide what comes back: an
// unapproved student gets the mentors with no contact rows.
const memberColumns = `${publicColumns},mentor_contacts(email,phone,linkedin_url,booking_url)`;

type EmbeddedRow = MentorRow & {
  mentor_contacts?: MentorContactRow | MentorContactRow[] | null;
};

function firstContact(row: EmbeddedRow): MentorContactRow | null {
  const contact = row.mentor_contacts;
  if (!contact) return null;
  return Array.isArray(contact) ? (contact[0] ?? null) : contact;
}

// withContacts is false on the public page, so it never asks for the gated
// table even when the reader is signed in.
export function useMentors({ withContacts }: { withContacts: boolean }) {
  const { status: authStatus, session } = useAuth();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const askContacts = withContacts && Boolean(session);

  useEffect(() => {
    // Wait for the session. Otherwise the first request always runs as an
    // anonymous reader and the contacts never arrive.
    if (authStatus === 'loading') return;

    let ignore = false;
    setStatus('loading');

    supabase
      .from('mentors')
      .select(askContacts ? memberColumns : publicColumns)
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true })
      .then(({ data, error }) => {
        if (ignore) return;
        if (error) {
          setStatus('error');
          return;
        }
        const rows = data as unknown as EmbeddedRow[];
        setMentors(
          rows.map((row) => ({ ...row, contact: askContacts ? firstContact(row) : null })),
        );
        setStatus('ready');
      });

    return () => {
      ignore = true;
    };
  }, [authStatus, askContacts, attempt]);

  return { mentors, status, retry };
}
