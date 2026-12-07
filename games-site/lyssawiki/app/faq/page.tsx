import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'LYSSA FAQ: Release Date, Price, Platforms & PvP',
  description:
    "LYSSA: Goddess of Rage FAQ from official sources: release date, free-to-play price, PC and mobile platforms, PvP and multiplayer, redeem codes, and pay-to-win.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Is LYSSA: Goddess of Rage free to play?',
    answer:
      'Yes. The Steam store page lists LYSSA as Free To Play. It is free to start rather than free of all monetization: the game sells crates, a battle pass, and recruitment options, but you can download and play without paying.',
  },
  {
    question: 'What platforms is LYSSA on?',
    answer:
      'As of December 7, 2026, LYSSA is playable on PC via Steam, on Android via Google Play, and on iOS via the App Store. The mobile listings are linked from the official LYSSA wiki.',
  },
  {
    question: 'When did LYSSA: Goddess of Rage release?',
    answer:
      'The Steam version released on December 4, 2026, per the Steam store page. The mobile version has existed longer: the official wiki documents a 7.0 update released March 26, 2024.',
  },
  {
    question: 'Is LYSSA turn-based or real-time?',
    answer:
      'Combat is turn-based. The official wiki calls LYSSA a turn-based tactical battler, and the Steam tags include Turn-Based Tactics and Turn-Based Strategy. The Steam blurb’s “real-time PvP” phrase describes live player matches, not real-time combat.',
  },
  {
    question: 'Does LYSSA have PvP or multiplayer?',
    answer:
      'Yes. The official wiki lists Ranked PvP in the Battle Room, and the Steam page tags the game Multiplayer and PvP with a ranked ladder, tournaments, and leaderboards. Alliances and community events add a group layer once you reach League 23.',
  },
  {
    question: 'Does LYSSA have redeem codes?',
    answer:
      'No officially confirmed redeem codes were found as of December 7, 2026. The official wiki has no codes page and its search returns zero results for codes, redeem, and promo. Free rewards come from quests, the Captain’s Path, the battle pass, leagues, and events.',
  },
  {
    question: 'How many commanders are in LYSSA?',
    answer:
      'There are six commanders as of December 7, 2026: Ethan, Rachie, Ceres, Melissa, Roxie, and Gia. Ethan is free to all players; Rachie, Ceres, and Melissa unlock at Leagues 25, 24, and 22; Roxie and Gia unlock through News Square events.',
  },
  {
    question: 'Is LYSSA on PS5 or consoles?',
    answer:
      'No official PS5 or console version was announced as of December 7, 2026. The Steam page and the official wiki describe PC and mobile platforms. Treat console versions as unconfirmed until an official announcement appears.',
  },
  {
    question: 'Is LYSSA pay-to-win?',
    answer:
      'LYSSA is free to play and sells crates, a battle pass, and recruitment, so spending can speed up collecting and upgrading mercenaries. The official sources do not publish a pay-to-win label. Free players progress through quests, leagues, events, the battle pass, and alliances.',
  },
  {
    question: 'Does LYSSA have cross-save or cross-play?',
    answer:
      'Cross-save and cross-play are not documented in the official sources we checked as of December 7, 2026. Because the game is on PC and mobile, cross-progression would be useful, but we will not claim it exists without an official statement.',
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
