import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ — Release Date, Price, Crossplay and Game Pass',
  description:
    "FreeStyle Football 2 FAQ: release date, $29.99 price, PS5 and Xbox, Game Pass, crossplay, 5v5 multiplayer, PC system requirements, characters and redeem codes.",
};

// Verified Q&As — answers use only the official sources checked 2026-12-28
// (Steam appdetails, Steam News, official site, Xbox store, PlayStation Store).
// Community-only claims are worded as such. Long-form answers live in the
// release-date FAQ guide: content/guides/release-date-platforms-faq.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did FreeStyle Football 2 release?',
    answer:
      'FreeStyle Football 2 released on December 3, 2026 at 10:00 UTC on Steam (PC), Xbox Series X|S / Xbox PC and PS5. Deluxe and Ultimate editions opened 72 hours earlier, on November 30, 2026 at 10:00 UTC (Steam News launch and pre-order notices).',
  },
  {
    question: 'How much does FreeStyle Football 2 cost?',
    answer:
      'The Standard edition is $29.99 USD on Steam and the PlayStation Store (checked December 28, 2026, no discount). The Deluxe edition is $39.99 and the Ultimate edition $69.99 (Xbox store prices). The Standard edition is included with Xbox Game Pass.',
  },
  {
    question: 'Is FreeStyle Football 2 free-to-play?',
    answer:
      'No. It is a paid game ($29.99) that also sells in-game items such as the $29.99 World Class Fours - Player Pass and the $11.99 Son Heung-min character. A free demo ran as a Free Weekend (December 25–27, 2026) with League Matches and in-game paid items unavailable.',
  },
  {
    question: 'Is FreeStyle Football 2 multiplayer?',
    answer:
      'Yes. It is a 5v5 online football game — ten players per match, each controlling one character. Steam lists Online PvP, Online Co-op and Cross-Platform Multiplayer. A chapter-based Story Mode (about 10–20 hours per the Xbox store) is also on offer.',
  },
  {
    question: 'Does FreeStyle Football 2 have crossplay?',
    answer:
      'Yes. Steam lists the Cross-Platform Multiplayer category and the June 10, 2026 demo announcement says "Crossplay: Implemented a cross-play system between PC and consoles". Cross-progression has not been announced.',
  },
  {
    question: 'Is FreeStyle Football 2 on PS5 and Xbox?',
    answer:
      'Yes on both. The PlayStation Store lists it as a Full Game at $29.99 with PS Plus required for online play. The Xbox store lists it for Xbox Series X|S, Xbox PC and Xbox Cloud Gaming, optimized for Xbox Series X|S and Xbox Play Anywhere.',
  },
  {
    question: 'Is FreeStyle Football 2 on Xbox Game Pass?',
    answer:
      'Yes. The Xbox store shows the Standard edition "Included with Game Pass"; cloud play is included with Xbox Game Pass Ultimate, while streaming with Game Pass Essential or Premium requires buying the game.',
  },
  {
    question: 'Does FreeStyle Football 2 have local multiplayer or split-screen?',
    answer:
      'No offline split-screen or local mode was found on the Steam, Xbox or PlayStation store pages. The game is an online 5v5 experience; the only single-player content is Story Mode [Unconfirmed].',
  },
  {
    question: 'What are the PC system requirements?',
    answer:
      'Minimum: Windows 10 64-bit, Intel i5-9400 or AMD Ryzen 5 3500X, 16 GB RAM, GTX 1650 or RX 6400, broadband, 60 GB. Recommended: Windows 11 64-bit, i5-12400 or Ryzen 5 5600, 16 GB RAM, RTX 2070 or RX 5700, 60 GB (Steam appdetails).',
  },
  {
    question: 'How many characters are in FreeStyle Football 2?',
    answer:
      'The official website lists ten characters (three FW, four MF, three DF); the December 2026 patch notes also name Thor, and Son Heung-min is a paid character. Base characters are recruited in the Lounge for 7,000 Reyal each after the December 17 update, and Qri is free.',
  },
  {
    question: 'Does FreeStyle Football 2 have redeem codes?',
    answer:
      'The official website FAQ confirms a coupon-code entry menu exists in-game, but no active redeem code has been published on the official Steam announcements or the official site as of December 28, 2026. The title is a paid game, not a Roblox-style code game.',
  },
  {
    question: 'What is the latest FreeStyle Football 2 update?',
    answer:
      'The December 23, 2026 Build Update (posted December 22): Son Heung-min standalone offer and League Match access, Top Player Replays for the top 100, Teamwork Rating B+ required for Reyal, mid-range shot angle changes, emote limits and a longer Freestyle Move input window.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer support, and the questions that come up before buying — answered from official sources.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
