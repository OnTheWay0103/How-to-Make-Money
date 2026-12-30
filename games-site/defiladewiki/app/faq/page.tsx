import type { Metadata } from 'next';
import Link from 'next/link';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Defilade FAQ: Release Date, Price, Platforms and Multiplayer',
  description:
    'Defilade FAQ: release date, price, platforms (Windows and macOS), multiplayer and co-op, how many players, demo status, review score and system requirements.',
};

// Answers come from official sources checked 2026-12-31: Steam appdetails and store page,
// Steam News (ISteamNews API, 38 items), Steam Community pinned developer threads, and the
// Steam GetNumberOfCurrentPlayers API. Community-only claims are marked as such.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Defilade release?',
    answer:
      'Defilade entered early access on December 15, 2026 on Steam. The store page lists "Release Date: Dec 15, 2026" and "Early Access Release Date: Dec 15, 2026". No full-release (1.0) date has been announced.',
  },
  {
    question: 'How much does Defilade cost?',
    answer:
      'Defilade costs $19.00 USD on Steam (checked December 31, 2026, no discount). It is a paid game, not free-to-play.',
  },
  {
    question: 'Which platforms is Defilade on?',
    answer:
      'Windows and macOS through Steam. The Steam appdetails lists windows: true, mac: true, linux: false. No PlayStation 5, Xbox or mobile version has been announced. Note that an Xbox Store game called "Defilade Command" is a different game.',
  },
  {
    question: 'Does Defilade have multiplayer or co-op?',
    answer:
      'Yes. Steam lists Single-player, Multi-player, PvP, Online PvP, Co-op and Online Co-op. Skirmish supports 1v1 up to 3v3 seats, Quick Match supports 1v1 or 2v2, and the Defend mode has a co-op option.',
  },
  {
    question: 'How many players can play Defilade?',
    answer:
      'The official Skirmish seat limit is 1v1 up to 3v3, and matches with three sides (1v1v1, 2v2v2) are mentioned in the December 26 patch notes. The exact total lobby cap is not stated in official text.',
  },
  {
    question: 'Is there a Defilade demo?',
    answer:
      'No. The demo was "officially decommissioned" on December 19, 2026: the developer said it had become very outdated. There is no current free trial.',
  },
  {
    question: 'What is the Defilade review score?',
    answer:
      'Steam shows Very Positive with 81% of the 5,120 user reviews positive (checked December 31, 2026). The appdetails recommendations total is 9,318, which covers all languages and non-Steam purchases.',
  },
  {
    question: 'How many people are playing Defilade?',
    answer:
      '13,118 players were in-game on December 31, 2026, according to Steam\'s GetNumberOfCurrentPlayers API. This is a live snapshot, not a peak.',
  },
  {
    question: 'What are the Defilade system requirements?',
    answer:
      'Minimum: Windows 10 64-bit, Intel Core i5-6500 / AMD Ryzen 3 1300X, 8 GB RAM, 4 GB VRAM Vulkan GPU (GTX 1650 / RX 570), 10 GB storage. On macOS: macOS 13 Ventura, Apple M1 or newer (Apple Silicon only), 8 GB RAM. Recommended: Windows 11 64-bit, Core i7-10700 / Ryzen 7 5800X, 16 GB RAM, RTX 3060 / RX 6700 XT 8 GB.',
  },
  {
    question: 'What languages is Defilade in?',
    answer:
      'Two: English (with full audio) and Simplified Chinese, per the Steam supported_languages field. The developer says the in-game wiki is "in english for now".',
  },
  {
    question: 'Does Defilade have cheat codes or a free Steam key?',
    answer:
      'No redeemable codes exist. Defilade is a paid game and the developer\'s store page and announcements list no code redemption system. Buy it from the official Steam store page.',
  },
  {
    question: 'Is Defilade the same as the military word "defilade"?',
    answer:
      'No. "Defilade" is a standard military term for protection from enemy fire using cover. The game takes its name from it, but pages about the word\'s meaning or "defilade vs enfilade" describe the term, not the game.',
  },
  {
    question: 'Are the "Star Wars" or "zombie" Defilade mods for this game?',
    answer:
      'No. Queries like "defilade star wars mod" or "defilade zombie mod" refer to mods for other games. RBGames has not announced official mod support and Steam Workshop is not listed in the game\'s Steam categories.',
  },
  {
    question: 'Is Defilade single-player or multiplayer only?',
    answer:
      'Both. It has a single-player Skirmish (1v1 up to 3v3 against bots, with bots in every seat), Frontlines and Defend modes, plus multiplayer lobbies and Quick Match. Saving is single-player only.',
  },
  {
    question: 'Does Defilade use AI-generated content?',
    answer:
      'The Steam page carries an AI Generated Content Disclosure: "In-game text, buildings and some fx, art and animations were made or translated with the help of AI tools." The developer adds that soldier models, vehicles, sounds and voices are human-made, and "Nothing is generated by AI while you play."',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Defilade FAQ</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer support and the questions that come up before buying — answered from official
        sources checked December 31, 2026. For the full write-ups, see the{' '}
        <Link href="/guides/defilade-release-date-price-and-platforms-faq" className="text-amber-400 hover:underline">
          release date and price guide
        </Link>{' '}
        and the{' '}
        <Link href="/guides/defilade-beginner-guide" className="text-amber-400 hover:underline">
          beginner guide
        </Link>
        .
      </p>
      <FAQ items={FAQ_ITEMS} />
    </div>
  );
}
