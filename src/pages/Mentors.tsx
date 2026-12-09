import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { PageHeader } from '../components/ui/PageHeader';
import { MentorList } from '../components/MentorTile';
import { ErrorNote, PendingLabel } from '../components/ui/Status';
import { buttonClassNames } from '../components/ui/Button';
import { useMentors } from '../hooks/useMentors';
import { useAuth } from '../auth/useAuth';

// The public mentor roster: names, photos and descriptions only. The contact
// details never load here. Approved students read them in the portal.
export function Mentors() {
  const { mentors, status, retry } = useMentors({ withContacts: false });
  const { status: authStatus, role } = useAuth();
  const canSeeContacts = authStatus === 'signedIn' && (role === 'student' || role === 'admin');

  return (
    <Layout
      title="Mentors · Yale Impact Expo"
      description="The mentors who work with Yale Impact Expo teams."
    >
      <PageHeader
        title="Mentors"
        lede={
          status === 'ready' && mentors.length > 0
            ? `${mentors.length} mentors who work with Expo teams. Approved students reach them through the portal.`
            : 'The people who work with Expo teams. Approved students reach them through the portal.'
        }
      >
        {canSeeContacts ? (
          <Link to="/portal/mentors" className={buttonClassNames('primary')}>
            Contact details in the portal
          </Link>
        ) : authStatus === 'signedIn' ? null : (
          <Link to="/signup" className={buttonClassNames('primary')}>
            Apply
          </Link>
        )}
      </PageHeader>

      <div className="wrap pb-20 pt-10">
        {status === 'loading' ? <PendingLabel /> : null}
        {status === 'error' ? (
          <ErrorNote title="The mentors did not load">
            Check your connection and{' '}
            <button type="button" onClick={retry} className="text-blue-700 underline">
              try again
            </button>
            .
          </ErrorNote>
        ) : null}
        {status === 'ready' && mentors.length === 0 ? (
          <p className="text-ink-500">Our first mentors will be announced soon.</p>
        ) : null}
        {status === 'ready' && mentors.length > 0 ? (
          <MentorList mentors={mentors} />
        ) : null}
      </div>
    </Layout>
  );
}
