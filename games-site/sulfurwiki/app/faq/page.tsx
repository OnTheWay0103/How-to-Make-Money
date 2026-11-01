import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'SULFUR FAQ: Release Date, Price, and Multiplayer',
  description:
    'SULFUR FAQ: release date, price, platforms, multiplayer plans, achievements, languages, controller support, and why this buy-to-play game has no codes.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did SULFUR release?',
    answer:
      'SULFUR 1.0 released on October 28, 2026, ending a two-year Early Access period. The 1.0 update includes the complete progression from beginning to end.',
  },
  {
    question: 'What platforms is SULFUR on?',
    answer:
      'SULFUR launched on October 28, 2026 for Windows PC via Steam, Nintendo Switch, Nintendo Switch 2, PlayStation 4, PlayStation 5, Xbox One, and Xbox Series X and S.',
  },
  {
    question: 'How much does SULFUR cost?',
    answer:
      'The Steam version costs $29.99 USD. The official 1.0 announcement states that the base price rose from $24.99 to $29.99 when Early Access ended, with regional prices adjusted proportionally.',
  },
  {
    question: 'Does SULFUR have multiplayer or co-op?',
    answer:
      'No. Multiplayer is not part of SULFUR 1.0. The developers plan to work on it as a future post-release update, but no date or player count has been announced.',
  },
  {
    question: 'Does SULFUR have codes?',
    answer:
      'No. SULFUR is a $29.99 buy-to-play game with no code redemption system, no in-game code entry screen, and no official code distribution. A codes page would have to invent codes, so this site does not publish one.',
  },
  {
    question: 'Is SULFUR still in Early Access?',
    answer:
      'No. SULFUR left Early Access with the 1.0 release on October 28, 2026. The developers plan free post-launch updates and have said they would like to explore DLC, but nothing further has been announced.',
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
