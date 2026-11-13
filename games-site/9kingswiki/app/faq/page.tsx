import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    '9 Kings FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// Answers are drawn from official sources only: the Steam store page, the
// 1.0 release announcement, and the developer's Steam patch notes. Figures are
// a 2026-11-14 snapshot. Anything the official record does not state is written
// as "not published" rather than guessed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Is 9 Kings out of Early Access?',
    answer:
      'Yes. 9 Kings left Early Access and launched into 1.0 on 12 November 2026, according to the official launch announcement. It had been in Early Access since 23 May 2025, a run of roughly 18 months during which the developers shipped patches #10 through #31.',
  },
  {
    question: 'How much does 9 Kings cost?',
    answer:
      'The Steam store lists 9 Kings at $19.99, with a 50% launch promotion bringing it to $9.99. The store page shows that promotion ending on 26 November. Prices vary by region and promotions expire, so check the store page for the current figure rather than relying on this snapshot from 14 November 2026.',
  },
  {
    question: 'What platforms is 9 Kings on?',
    answer:
      'Windows and macOS only. The Steam store lists Windows and macOS as supported platforms; Linux, consoles and mobile are not listed. Cross-platform multiplayer means Windows and macOS players share the same multiplayer pool, not that other platforms exist.',
  },
  {
    question: 'Does 9 Kings have co-op or multiplayer?',
    answer:
      'It has multiplayer, but not co-op. The store describes "async multiplayer mode" that pits you against eight rival kings, and the feature list shows Online PvP and Cross-Platform Multiplayer with no co-op category. You build a kingdom on your own schedule and other players fight it later. Multiplayer unlocks after you have played the base game nine times.',
  },
  {
    question: 'Do I need to win to unlock multiplayer?',
    answer:
      'No. The unlock condition is that you have played the base game nine times — played, not won. Quest Mode, by contrast, unlocks after one win at any difficulty, and the Joker custom mode unlocks after you unlock all nine kings.',
  },
  {
    question: 'How long is one run in 9 Kings?',
    answer:
      'The core experience is 33 years, and the developers describe that as permanent design rather than a launch target. Endless Mode continues past year 33 toward year 99, with the Jack of Chaos appearing at year 34. A single run is therefore a fixed-length campaign rather than an open-ended one.',
  },
  {
    question: 'How many kings and cards are in 9 Kings?',
    answer:
      'Nine playable kings, and the 1.0 announcement lists 130+ cards, 140+ decrees and 110+ perks. Each king has its own starting deck, its own perk pool, and — as of 1.0 — nine unique decrees, alongside a shared pool of universal decrees. There are also 81 quest challenges, nine per kingdom.',
  },
  {
    question: 'Is there a demo of 9 Kings?',
    answer:
      'Yes. The Steam store page carries a PC demo download. The store does not describe the demo as a separate mode, so expect the same core loop with a limited card and king selection rather than a distinct game.',
  },
  {
    question: 'Are there 9 Kings codes to redeem?',
    answer:
      'There is no code-redemption system documented for 9 Kings. Progression is unlocked by play — nine games for multiplayer, one win for Quest Mode, all nine kings for the Joker — and no official announcement or store page mentions redeemable codes. Pages promising "9 Kings codes" are not describing an official mechanic; treat them as unverified.',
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
