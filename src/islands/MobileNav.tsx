import { useEffect, useId, useState } from 'react';

interface NavLink {
  href: string;
  label: string;
}

interface MobileNavProps {
  links: NavLink[];
  phone: string;
  email: string;
}

// Mobile hamburger menu — the one interactive island that needs client JS.
export default function MobileNav({ links, phone, email }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // Close the panel automatically if the viewport grows back to desktop size.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = () => setOpen(false);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-green-600/30 text-green-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {open ? (
            <path d="M6 6l12 12M18 6l-12 12" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full z-40 border-t border-green-600/10 bg-cream-50 px-4 py-4 shadow-lg"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-lg px-3 py-3 text-lg font-medium text-green-800 hover:bg-green-50"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4 flex flex-col gap-1 border-t border-green-600/10 pt-4 text-sm text-ink-700">
            <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-green-700">
              {phone}
            </a>
            <a href={`mailto:${email}`} className="hover:text-green-700">
              {email}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
