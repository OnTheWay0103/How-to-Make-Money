import Link from 'next/link';

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/guides', label: 'Guides' },
  { href: '/faq', label: 'FAQ' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: 'https://store.steampowered.com/app/4251460/', label: 'Steam', external: true },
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
          {/* Copyright */}
          <p className="text-sm text-gray-500 text-center">
            &copy; 2026 Godzilla: Destroy All Monsters Melee Remastered Wiki. Unofficial fan wiki. Godzilla: Destroy All Monsters Melee Remastered is a trademark of Pipeworks Studios / Atari.
          </p>

          {/* Feedback email — 每页可见的反馈通道，subject 带站名便于归类（2026-11-27 加） */}
          <p className="text-sm text-gray-500 text-center">
            Feedback:{' '}
            <a
              href="mailto:zhaoq8278@gmail.com?subject=Feedback%20-%20Godzilla%3A%20Destroy%20All%20Monsters%20Melee%20Remastered%20Wiki"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
            >
              zhaoq8278@gmail.com
            </a>
          </p>

          {/* Nav Links */}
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

          {/* Legal Links */}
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
