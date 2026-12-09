import { NavLink } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { asset } from '../../lib/asset';

// Partners, Mentors and Team step out of the bar on phones so Apply and Log in
// fit; the home page links to them.
const navItems: { to: string; label: string; pill?: 'gold' | 'night'; wideOnly?: boolean }[] = [
  { to: '/sponsors', label: 'Partners', wideOnly: true },
  { to: '/mentors', label: 'Mentors', wideOnly: true },
  { to: '/students', label: 'Students' },
  { to: '/team', label: 'Team', wideOnly: true },
];

export function Header() {
  const { status } = useAuth();
  // The last item changes with the session. The markup does not.
  const account = status === 'signedIn' ? { to: '/portal', label: 'Portal' } : { to: '/login', label: 'Log in' };
  const items = [...navItems, { to: '/signup', label: 'Apply', pill: 'gold' as const }, { ...account, pill: 'night' as const }];

  // The bar is steel blue-grey, so it reads apart from both the cream bands
  // and the night ones. Apply is a gold pill, the account link a navy one.
  return (
    <header className="sticky top-0 z-40 border-b border-[#b5bfcf] bg-steel">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4 sm:gap-6">
        <NavLink
          to="/"
          className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          <img
            src={asset('/brand/impex.png')}
            alt="Yale Impact Expo"
            width={70}
            height={26}
            className="h-[26px] w-auto"
          />
        </NavLink>
        <nav aria-label="Main" className="min-w-0">
          <ul className="flex items-center gap-x-4 sm:gap-x-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item) => (
              <li key={item.to} className={`shrink-0 ${item.wideOnly ? 'max-sm:hidden' : ''}`}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    item.pill
                      ? `inline-block rounded-full px-3.5 py-1 text-sm font-medium transition-colors duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                          item.pill === 'gold'
                            ? 'bg-brand font-bold text-night hover:bg-[#ecc285]'
                            : 'bg-night text-white hover:bg-blue-700'
                        }`
                      : `text-sm underline-offset-[6px] transition-colors duration-200 ease-out hover:text-ink-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                          isActive ? 'font-medium text-ink-900 underline' : 'text-ink-700'
                        }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
