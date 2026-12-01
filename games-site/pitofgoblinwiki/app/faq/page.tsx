import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "PIT OF GOBLIN FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did PIT OF GOBLIN release?',
    answer:
      'Version 1.0 launched on 3 November 2026. The game had been in Steam Early Access since 17 December 2024. [Official: Steam 1.0 announcement]',
  },
  {
    question: 'What platforms is it on?',
    answer:
      'PC (Steam), PlayStation 5 and Xbox Series X|S. The Xbox version is also available through Game Pass, and crossplay works across all three platforms. [Official: Steam 1.0 announcement]',
  },
  {
    question: 'How much does it cost?',
    answer:
      'The base price is $7.99 / €7.99. The Steam price moved from $5.99 to $7.99 on 15 November 2026 to match the console versions. Discounts still happen during sales. [Official: Steam 1.0.6.0 announcement]',
  },
  {
    question: 'How many players can play together?',
    answer:
      'Up to six. The 1.0 update raised the goblin limit from four to six. [Official: Steam 1.0 announcement]',
  },
  {
    question: 'Is there crossplay?',
    answer:
      'Yes. PC, PS5 and Xbox Series X|S players can play together. All players should be on the same game version for the lobby to work reliably. [Official: Steam 1.0 announcement]',
  },
  {
    question: 'Can I play solo?',
    answer:
      'Yes, but the game is designed around co-op. Solo is the same loop with less carrying capacity and no one to revive you. [Official: Steam 1.0 announcement]',
  },
  {
    question: 'What is the latest patch?',
    answer:
      'Hotfix 1.0.6.2, released 20 November 2026. It targets hosts that could not accept more than one player in a lobby and only affects Steam players. [Official: Steam 1.0.6.2 announcement]',
  },
  {
    question: 'Is a new update coming?',
    answer:
      'Yes. The 26 November 2026 Steam Awards post says the team is working on a Holiday Update referred to as Goblinmas. No release date or content list has been announced. [Official: Steam announcement]',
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
