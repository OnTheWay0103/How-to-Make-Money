import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Psycho-Sleuth FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Psycho-Sleuth release?',
    answer:
      'Psycho-Sleuth released on 4 November 2026 for Windows PC (Steam store page). The official press release announces 5 November 2026 for Steam and STOVE; the one-day difference is a regional and storefront artefact, not a delay.',
  },
  {
    question: 'How much does Psycho-Sleuth cost?',
    answer:
      'The base game is $19.99 in the US and ¥65 CNY on Steam, with a Deluxe Edition at ¥117, a soundtrack at ¥24 and an artbook at ¥28. It is buy-to-play with no redeem codes, and the launch discount was time-limited.',
  },
  {
    question: 'How many chapters does Psycho-Sleuth have?',
    answer:
      'Five chapters, each a werewolf-style round with an investigation and a trial (NoisyPixel review). The Steam page does not print a chapter count, so the five-chapter figure is consistent review-and-community reporting.',
  },
  {
    question: 'How long is Psycho-Sleuth?',
    answer:
      'Roughly 20 to 25 hours, depending on reading speed and how thoroughly you investigate (community-reported). The script is over 500,000 characters with full Japanese voice acting for key scenes (official press release).',
  },
  {
    question: 'How long is the demo?',
    answer:
      'About 3 to 3.3 hours at the median, covering the first chapter and the start of the second (Steamograph, community-reported). The demo is free and has its own Steam app ID, 3753800.',
  },
  {
    question: 'Where can I play Psycho-Sleuth?',
    answer:
      'On Windows PC via Steam and STOVE, with coverage also placing it on the Epic Games Store. It is single-player only, with no co-op or multiplayer mode.',
  },
  {
    question: 'Is Psycho-Sleuth on PS5 or Switch?',
    answer:
      'Not at launch, and there is no official date. Coverage reports that a console port would depend on sales (community-reported). Treat any specific console date as unconfirmed unless PHOSEPO or the publishers announce it.',
  },
  {
    question: 'Does Psycho-Sleuth have codes or co-op?',
    answer:
      'No. It is a buy-to-play visual novel with no redeem codes, and it is single-player only. The only optional purchases are the soundtrack, artbook and Deluxe bundle (Steam store page).',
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
