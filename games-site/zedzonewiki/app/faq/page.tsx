import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'ZED ZONE FAQ: Release Date, Price, Platforms and Co-op',
  description:
    'ZED ZONE FAQ answers release date, price and discount, Windows-only platforms, co-op player counts, Steam Deck status and the official console rules.',
};

// Answers are drawn from the Steam store page and the official Steam announcement
// stream (both checked 2026-11-11). Anything the developer has not published is
// marked unconfirmed rather than guessed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did ZED ZONE release?',
    answer:
      'ZED ZONE left Early Access with its 1.0 release in November 2026. The Steam store page lists Nov 5, 2026, and the official 1.0 announcement writes November 6, 2026 (UTC+8) — the same launch moment in two time zones. The Early Access release date was Mar 29, 2023. Source: Steam store page and official 1.0 announcement, checked 2026-11-11.',
  },
  {
    question: 'How much does ZED ZONE cost?',
    answer:
      'The standard price is $11.99. At launch the game is 40% off at $7.19, and the store page says the offer ends November 19. The 1.0 announcement describes the discount as 40% off for the first two weeks. The store page does not give a time zone for the offer end, so we cannot say exactly when on November 19 it expires. Source: Steam store page, checked 2026-11-11.',
  },
  {
    question: 'Is ZED ZONE coming to Xbox or PS5?',
    answer:
      'No official console version exists in the Steam store data or the official announcement stream. The store API lists Windows only (macOS and Linux are false). The developer has not announced an Xbox or PlayStation release, and we will not invent a date. Source: Steam store page and official announcement stream, checked 2026-11-11.',
  },
  {
    question: 'How many players can play ZED ZONE co-op?',
    answer:
      '1.0 supports up to 8 players, with 4 as the default and the host able to raise the cap. Horde Mode caps at 4 players. Joining uses a 6-digit room code, a public room list, Steam friend invites or LAN, with an optional password. Source: official 1.0 announcement, checked 2026-11-11.',
  },
  {
    question: 'Does ZED ZONE run on Steam Deck?',
    answer:
      'Unconfirmed. The Steam store page and the appdetails response we checked do not include a Steam Deck compatibility rating. That does not mean the game runs badly on Deck; it means Valve has not published a rating in the data we can read. Do not treat a third-party label as official. Source: Steam store page, checked 2026-11-11.',
  },
  {
    question: 'Does ZED ZONE have cheat codes or console commands?',
    answer:
      'There are no redeemable promo codes. There is an official developer console: the 1.0 Horde Challenge rules name console commands, trainers and save-file swapping as cheating that results in disqualification. Community tables from 2023 document four commands and an item ID list, but those IDs are not confirmed for 1.0. Source: official Horde Challenge announcement and community command tables, checked 2026-11-11.',
  },
  {
    question: 'Is ZED ZONE still in Early Access?',
    answer:
      'No. It left Early Access with the 1.0 release in November 2026 after starting Early Access on Mar 29, 2023. The current build includes co-op, Far Island, ten new areas, farming, Cataclysm and Horde modes, and a reworked skill tree. Source: Steam store page and official 1.0 announcement, checked 2026-11-11.',
  },
  {
    question: 'What are the system requirements?',
    answer:
      'Minimum: Windows XP, Intel i3 or AMD R3, 2 GB RAM, Nvidia GTX 660, DirectX 10, 300 MB storage. Recommended: Windows 10, Intel i7 or AMD R7, 8 GB RAM, Nvidia GTX 1060, DirectX 11, 500 MB storage. These are the store page figures, including the unusually low storage numbers. Source: Steam store page, checked 2026-11-11.',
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
