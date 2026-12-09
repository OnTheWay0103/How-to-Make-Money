import Link from 'next/link';

const footerLinks = [
  { href: '/builds', label: 'Builds' },
  { href: '/build-planner', label: 'Build Planner' },
  { href: '/lunar-melody-dlc', label: 'Lunar Melody' },
  { href: '/tier-list', label: 'Tier List' },
  { href: '/beginner-builds', label: 'Beginner' },
  { href: 'https://store.steampowered.com/app/1217060/', label: 'Steam', external: true },
];

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
];

export default function Footer() {
  return (
    <footer className="bg-[#071013] border-t border-gray-800/60 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm text-gray-500 text-center">
            &copy; 2026 Gunfire Reborn Builds. Unofficial fan guide. Gunfire Reborn is a trademark of Gunfire Reborn Studio / Duoyi Games.
          </p>

          <p className="text-sm text-gray-500 text-center">
            Feedback:{' '}
            <a
              href="mailto:zhaoq8278@gmail.com?subject=Feedback%20-%20Gunfire%20Reborn%20Builds"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
            >
              zhaoq8278@gmail.com
            </a>
          </p>

          <nav className="flex items-center gap-6 flex-wrap justify-center">
            {footerLinks.map((link) => {
              if (link.external) {
                return (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                    {link.label}
                  </a>
                );
              }
              return (
                <Link key={link.href} href={link.href} className="text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <nav className="flex items-center gap-4 flex-wrap justify-center">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-gray-600 hover:text-gray-400 transition-colors duration-200">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
