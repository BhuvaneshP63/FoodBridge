import { NAV_LINKS } from '../data/foodbridgeData';

export function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#17231D]/12 bg-[#14261D] text-[#E6ECE7] dark:border-white/10 dark:bg-[#070E0B]">
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
            >
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#2D6A4F" />
                <path
                  d="M7 20.5C10 15.5 13.5 13 16 13C18.5 13 22 15.5 25 20.5"
                  stroke="#FAF8F3"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
                <path
                  d="M16 13V7.5M16 7.5C18.8 7.5 20.6 9 20.6 11.4C18 11.4 16 10.2 16 7.5Z"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-xl font-bold text-white">FoodBridge</span>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D2DFD6]">
              Connecting Surplus Food with People in Need. A social-impact platform concept
              modeling safer, faster collaboration between kitchens, NGOs, and volunteers.
            </p>

            <div className="mt-5 space-y-1 text-[13px] text-[#C2D1C7]">
              <p className="font-semibold text-white">Developed by Bhuvanesh P</p>
              <p>Web Development Internship – Task 3</p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#A3E635]">
              Quick Navigation
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#DDE7E0] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Disclaimer */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
              Project Disclaimer
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-[#D2DFD6]">
              This website is an independent educational prototype created using AI tools
              for a Web Development Internship task, and is not an official InAmigos
              Foundation service. All partner organizations, donation logs, volunteer
              registrations, and impact metrics shown on this site are fictional
              demonstrations. No real donations, personal data, or payments are processed.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#C2D1C7] sm:flex-row sm:items-center">
          <p>FoodBridge Educational Prototype · Good Food. Greater Impact.</p>
          <p>Static client-side application · Zero external data transmission</p>
        </div>
      </div>
    </footer>
  );
}
