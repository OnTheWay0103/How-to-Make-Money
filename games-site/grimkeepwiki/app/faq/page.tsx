import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ — Release Date, Price, Platforms and Demos',
  description:
    'GrimKeep FAQ: November 30 2026 release date, $14.99 price, Steam and PS5 platforms, Steam Deck Verified, single-player only, demo status and no codes.',
};

// Verified Q&As — answers use only the official sources checked 2026-12-29
// (Steam appdetails, Steam store HTML, Steam News API, official site grimkeepgame.com,
// PlayStation Store, Steam current players API). Community-only claims are worded as such.
// Long-form answers live in content/guides/grimkeep-release-date-price-and-platforms-faq.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did GrimKeep release?',
    answer:
      'GrimKeep launched on November 30, 2026 on Steam (Windows and macOS) and PlayStation 5 (Steam release date "Nov 30, 2026"; PlayStation Store releaseDate 2026-11-30). The official site FAQ says "GrimKeep came out on November 30, 2026, on Steam and PlayStation 5, and is available now".',
  },
  {
    question: 'How much does GrimKeep cost?',
    answer:
      'It costs $14.99 USD on Steam and on PlayStation 5. On December 29, 2026 the Steam appdetails price was initial 1499 / final 1499 with discount_percent 0, and the PS Store listed $14.99. A launch promotion ran at "35% off for a limited time" from November 30.',
  },
  {
    question: 'Is GrimKeep free to play?',
    answer:
      'No. Steam appdetails lists is_free as false and a $14.99 price, and the PS Store lists $14.99. It is a paid single-player roguelite with no in-game purchases or DLC listed in the appdetails data on December 29, 2026.',
  },
  {
    question: 'Is GrimKeep on PS5?',
    answer:
      'Yes. The official FAQ says GrimKeep is out "on Steam for Windows, macOS, Steam Deck and Steam Machine, and on PlayStation 5". The PlayStation Store lists the game at $14.99 for PS5 with a 4.48/5 rating from 234 ratings (December 29, 2026).',
  },
  {
    question: 'Is there a GrimKeep demo?',
    answer:
      'No. The official FAQ says: "The free GrimKeep demo was on Steam during Steam Next Fest in October 2026 and has since been taken down." The demo ran from October 6 to October 26, 2026 and covered The Outskirts region.',
  },
  {
    question: 'Is GrimKeep multiplayer?',
    answer:
      'No. The official FAQ says "GrimKeep is a single-player game: one run, your build, your decisions." Steam categories list Single-player only — no Multiplayer, PvP or Co-op tags.',
  },
  {
    question: 'Can I play GrimKeep on Steam Deck?',
    answer:
      'Yes. The October 9, 2026 announcement says "GrimKeep is now Steam Deck verified", and the official FAQ says the game is "Steam Deck Verified and Steam Machine Verified". PC requirements are modest (4 GB RAM minimum, 1 GB storage).',
  },
  {
    question: 'Is GrimKeep on Nintendo Switch?',
    answer:
      'No Switch version has been found in any official source on December 29, 2026. The official platforms are Steam (Windows, macOS, Steam Deck, Steam Machine) and PlayStation 5. [Unconfirmed for any future port]',
  },
  {
    question: 'Does GrimKeep have redeem codes?',
    answer:
      'No redeem codes are published. GrimKeep is a paid single-player game with no code system mentioned in any official source — no codes entry on the Steam page and no code posts in the Steam news feed. There is nothing to redeem.',
  },
  {
    question: 'What are the GrimKeep system requirements?',
    answer:
      'Windows minimum: Windows 10, Intel Core i3-4130 or AMD FX-4300, 4 GB RAM, a DirectX 11 graphics card with 1 GB VRAM (GT 730 / R7 240 / HD 4400), 1 GB storage. Recommended: Windows 10/11 64-bit, Core i5-8400 or Ryzen 5 2600, 8 GB RAM, GTX 1050 or RX 560 or Intel Iris Xe. macOS minimum: macOS 12 or later, Apple M1 or Intel Core i5 (2015+), 4 GB RAM, Metal GPU.',
  },
  {
    question: 'Which languages does GrimKeep support?',
    answer:
      'Steam lists 16 languages: English (full audio), French, Italian, German, Spanish - Spain, Portuguese - Brazil, Portuguese - Portugal, Russian, Simplified Chinese, Swedish, Ukrainian, Japanese, Korean, Traditional Chinese, Polish and Turkish. The official FAQ says 15 and lists Spanish (Spain and Latin America) as one item; the Steam list is the store-facing one.',
  },
  {
    question: 'What do reviews say about GrimKeep?',
    answer:
      'On December 29, 2026 Steam showed Mostly Positive: 79% of the 569 user reviews positive. The PlayStation Store showed 4.48 out of 5 from 234 ratings. Top Steam reviews complain about difficulty and slow progression; positive reviews cite the art style and build depth. No Metacritic score was found — [Unconfirmed].',
  },
  {
    question: 'Is GrimKeep like Slay the Spire?',
    answer:
      'The official FAQ says: "If you\'re looking for games like Slay the Spire, GrimKeep belongs to the same genre: a roguelite run across a branching map of fights, elites, shops and events, with items that trigger in combat, turn-based fights and a build you shape as you go." The difference: "What you build is different. In GrimKeep it\'s a bag of dice instead of a deck."',
  },
  {
    question: 'Can I save in the middle of a run?',
    answer:
      'Yes. The official FAQ says: "GrimKeep saves your run as you move across the map. If you quit in the middle of a fight, the run is waiting when you come back, but that fight starts over." Steam also lists Save Anytime and Steam Cloud.',
  },
  {
    question: 'What is the latest GrimKeep update?',
    answer:
      'The December 22, 2026 patch (referred to in the patch notes as v1.4): Run History in the Grimoire, Win Badge on character select, seasonal December/January items, snow weather, skill drag and auto-equip, a new Reset Tutorial option, and Crucible/achievement/unlock fixes. The official 2027 Q1 roadmap lists Patch 5 and a Major update with three new characters and Corruption Mode.',
  },
  {
    question: 'How many players are playing GrimKeep?',
    answer:
      'The Steam current-players API returned 142 players on December 29, 2026 (app 3509380). Official peak figures are not published — [Unconfirmed].',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer, Steam Deck, demo and codes — answered from official sources
        checked on December 29, 2026.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
