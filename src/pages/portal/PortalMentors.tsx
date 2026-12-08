import { Layout } from '../../components/layout/Layout';
import { PageHeader } from '../../components/ui/PageHeader';
import { PortalNav } from '../../components/portal/PortalNav';
import { MentorContactList, MentorContactLocked, MentorList } from '../../components/MentorTile';
import type { Mentor } from '../../types/db';
import { ErrorNote, PendingLabel, StatusBox } from '../../components/ui/Status';
import { useMentors } from '../../hooks/useMentors';
import { useAuth } from '../../auth/useAuth';

// The portal mentor list. It asks for the gated contacts. Row Level Security
// returns them only to an approved member, so an applicant still under review
// sees the same names, photos and descriptions as the public page.
export function PortalMentors() {
  const { isApprovedMember } = useAuth();
  const { mentors, status, retry } = useMentors({ withContacts: true });

  function renderContact(mentor: Mentor) {
    if (mentor.contact) return <MentorContactList contact={mentor.contact} />;
    return (
      <MentorContactLocked>
        {isApprovedMember
          ? 'No contact details on file yet.'
          : 'Contact details open once the team approves your application.'}
      </MentorContactLocked>
    );
  }

  return (
    <Layout title="Mentors · Yale Impact Expo" description="The mentors who work with Expo teams.">
      <PortalNav />
      <PageHeader
        title="Mentors"
        lede="The people who work with Expo teams. Once you are approved, each one shows how to reach them."
      />

      <div className="wrap pt-8">
        {isApprovedMember ? (
          <StatusBox title="Contacts open" tone="done">
            Your application is approved, so each mentor below shows how to reach that mentor. Please keep these
            details within the Expo.
          </StatusBox>
        ) : (
          <StatusBox title="Contacts locked">
            You can read about every mentor now. Their contact details open here once the team approves
            your application.
          </StatusBox>
        )}
      </div>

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
          <p className="text-ink-500">No mentors yet. Check back soon.</p>
        ) : null}
        {status === 'ready' && mentors.length > 0 ? (
          <MentorList mentors={mentors} renderContact={renderContact} />
        ) : null}
      </div>
    </Layout>
  );
}
