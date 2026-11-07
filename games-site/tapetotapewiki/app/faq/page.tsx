import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ: Release Date, Price and Platforms',
  description:
    'Tape to Tape FAQ — 1.0 release date, price, platforms, online multiplayer support, Steam Deck status, languages, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Tape to Tape release?',
    answer:
      'Tape to Tape 1.0 released on October 23, 2026. The game had been in Early Access since May 3, 2023.',
  },
  {
    question: 'How much does Tape to Tape cost?',
    answer:
      'Tape to Tape costs $19.99 on Steam in the United States. Prices on PlayStation, Xbox and Switch are set by each storefront and can differ.',
  },
  {
    question: 'What platforms does Tape to Tape support?',
    answer:
      'Tape to Tape is available on PC (Steam), PlayStation 5, Xbox Series X|S, and Nintendo Switch. The 1.0 release launched on all platforms on October 23, 2026.',
  },
  {
    question: 'Does Tape to Tape have online multiplayer?',
    answer:
      'No. The official store page says Tape to Tape does not feature native online multiplayer. Local co-op is supported, Play Now supports up to 10 local players, and you can play remotely with Steam Remote Play Together or a third-party service such as Parsec.',
  },
  {
    question: 'Is Tape to Tape still in Early Access?',
    answer:
      'No. Tape to Tape left Early Access with the 1.0 launch on October 23, 2026. The 1.0 update rebuilt the campaign and replaced the old puck currency with a challenge-based unlock system.',
  },
  {
    question: 'Does Tape to Tape have codes?',
    answer:
      'No. Tape to Tape is a buy-to-play game with no redeemable codes. Any page offering Tape to Tape codes is not offering a real in-game code.',
  },
  {
    question: 'What difficulties does Tape to Tape have?',
    answer:
      'Tape to Tape has four difficulties: Rookie, Pro, Veteran and Nightmare. Nightmare was added in 1.0, and the other three were rebalanced at the same time.',
  },
  {
    question: 'How many squads are in Tape to Tape?',
    answer:
      'There are 19 playable squads. Each squad changes the rules of a run rather than only the stats, and squad-specific challenges are part of the unlock system.',
  },
  {
    question: 'Does Tape to Tape support Steam Deck?',
    answer:
      'Community reports say Tape to Tape runs on Steam Deck, but it is not Steam Deck Verified as of November 2026. Treat performance as unconfirmed until you test it on your own device.',
  },
  {
    question: 'What languages does Tape to Tape support?',
    answer:
      'The 1.0 release added Simplified Chinese, Czech, Finnish, German, Japanese, Brazilian Portuguese, Romanian, Russian and Ukrainian. The developer says more languages are planned.',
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
