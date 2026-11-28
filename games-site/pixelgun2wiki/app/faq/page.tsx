import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Pixel Gun 2 FAQ: Release Date, Price and Platforms',
  description:
    'Answers to the most common Pixel Gun 2 questions: release date, free-to-play price, platforms, cross-platform play, co-op, skins and Cubic ID.',
};

// Verified Q&As sourced from the Steam store page (app 3456950) and official
// Steam News for the same app. No answer here is unsourced.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Is Pixel Gun 2 free to play?',
    answer:
      'Yes. The Steam store lists Pixel Gun 2 as Free To Play with in-app purchases.',
  },
  {
    question: 'When did Pixel Gun 2 release?',
    answer:
      'Pixel Gun 2 released on 26 November 2026, according to the Steam store release date and the official launch announcement.',
  },
  {
    question: 'What platforms is Pixel Gun 2 on?',
    answer:
      'Pixel Gun 2 is on Windows PC, Steam Deck and mobile. The store lists Windows only for PC (macOS was stated as in development), and no console version is announced.',
  },
  {
    question: 'Is Pixel Gun 2 cross-platform?',
    answer:
      'Yes. The store lists Cross-Platform Multiplayer and describes shared progression between PC and mobile on one account.',
  },
  {
    question: 'Can you play Pixel Gun 2 with friends?',
    answer:
      'Yes. The store lists Co-op and Online Co-op and says you can team up with friends; the developers said squads and private matches were planned for full release.',
  },
  {
    question: 'Does the demo progress carry over?',
    answer:
      'No. The developers state that demo progress cannot be moved to the full game, though linking Cubic ID earns a thank-you gift.',
  },
  {
    question: 'Do skins affect gameplay in Pixel Gun 2?',
    answer:
      'The developers state that skins are about style, expression and lore and are not about giving players an advantage.',
  },
  {
    question: 'What is Cubic ID?',
    answer:
      'Cubic ID is the single profile shared across Pixel Gun 3D and Pixel Gun 2, intended to sync progress across devices.',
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
