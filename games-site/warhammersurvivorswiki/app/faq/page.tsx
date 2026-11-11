import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Warhammer Survivors FAQ: Release Date, Price and Platforms',
  description:
    'Warhammer Survivors FAQ: release date, unlock time, price, platforms, Game Pass, Steam Deck, demo status and co-op support, answered from official sources.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Warhammer Survivors release?',
    answer:
      'Warhammer Survivors released on 10 November 2026. The official Global Release Information post gives the unlock time as 10am GMT on that date.',
  },
  {
    question: 'What time did Warhammer Survivors unlock?',
    answer:
      '10am GMT, which the official post lists as 11am CET, 2am PST and 5am EST. Those are the PC-side times; the official material does not give separate unlock times for each console or mobile store.',
  },
  {
    question: 'What platforms is Warhammer Survivors on?',
    answer:
      'PC through Steam and GOG, PlayStation 5, Xbox Series X|S, Nintendo Switch 1, Nintendo Switch 2, iOS and Android. Four official sources list the same platform set.',
  },
  {
    question: 'How much does Warhammer Survivors cost?',
    answer:
      '£6.39 / $7.99 / €7.49 at standard price, with a 10% launch discount bringing it to £5.75 / $7.19 / €6.74. Auroch notes that prices can vary slightly by platform and region; the Steam China price is ¥33.00, or ¥29.70 with the launch offer.',
  },
  {
    question: 'Is Warhammer Survivors on Xbox Game Pass?',
    answer:
      'Yes, at launch. Both official press releases confirm Xbox Game Pass availability on day one, and media coverage specifies Game Pass Ultimate and PC Game Pass.',
  },
  {
    question: 'Is Warhammer Survivors Steam Deck verified?',
    answer:
      'Yes. Auroch announced Steam Deck verified status on 16 October 2026, and the launch press release repeats it. No frame-rate or battery figures have been published for the Deck.',
  },
  {
    question: 'Is the Warhammer Survivors demo still available?',
    answer:
      'As of 11 November 2026, yes. The Steam store page still shows a Download Warhammer Survivors Demo button, and the demo was also available on Xbox PC. Auroch has not said how long the demo will stay up.',
  },
  {
    question: 'Does demo progress carry over to the full game?',
    answer:
      'No. Auroch states that demo progress does not carry into the full release. Progress from the earlier demo also did not carry into the current demo, so each version starts fresh.',
  },
  {
    question: 'Does Warhammer Survivors have multiplayer or co-op?',
    answer:
      'No. The Steam feature list is Single-player only and no official announcement describes co-op or multiplayer. The game has an AI follower system, but that is not another player. A future update could add modes; none has been announced.',
  },
  {
    question: 'How many playable characters are there?',
    answer:
      'The official count is 40+ playable characters across Warhammer 40,000 and Warhammer Age of Sigmar. Community tracking has named 32 so far, so the full roster is not yet documented.',
  },
  {
    question: 'How many weapons are in the game?',
    answer:
      'The official count is 75+ weapons, including the Boltgun, Astartes Chainsword and Whirlwind Axes. Weapons can be combined with power-ups and evolved into stronger forms.',
  },
  {
    question: 'Who developed and published Warhammer Survivors?',
    answer:
      'Auroch Digital developed and published the game, in partnership with Warhammer and poncle. Games Workshop is the Warhammer IP owner, not the publisher of record.',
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
