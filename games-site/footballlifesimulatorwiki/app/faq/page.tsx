import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Football Life Simulator FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// Verified on 2026-11-18 against Steam store data (IStoreBrowseService,
// app 3158270), the Steam achievements page and official Steam announcements.
// Full evidence chain: keyword-results/footballlifesimulator-sources.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Football Life Simulator?',
    answer:
      'A single-player football life sim developed and published by Ludu Arts. You train, play decisive match moments, drive through one continuous city and spend what you earn. The Steam description is "Live a footballer’s whole life: matches, training, and an open city to drive through between them."',
  },
  {
    question: 'When did Football Life Simulator release?',
    answer:
      'Version 1.0 launched on 4 November 2026, ending an Early Access period that began on 11 April 2025. The 1.0 release was a full rebuild: travel moved to a continuous open city, and the old map-teleport system was removed.',
  },
  {
    question: 'Do Early Access saves carry over to 1.0?',
    answer:
      'No. The developer’s 1.0 announcement states that existing saves will not carry over and that 1.0 is "a fresh start for everyone". If you played before November 2026, expect to start a new career.',
  },
  {
    question: 'How much does Football Life Simulator cost?',
    answer:
      'The list price on Steam is $19.99. When we checked on 18 November 2026 it was 40% off at $11.99, and price trackers listed a historical low of $8.99. Discounts rotate, so check the store page for the current price.',
  },
  {
    question: 'Is Football Life Simulator multiplayer or co-op?',
    answer:
      'No. Steam lists a single supported player category for the game, and no co-op or online mode appears in the store metadata or any official announcement. The only related Steam features listed are Cloud saves and Family Sharing.',
  },
  {
    question: 'Can you play Football Life Simulator on PS5 or Xbox?',
    answer:
      'There is no console version. The Steam build is Windows-only and no PlayStation or Xbox release has been announced. A separate mobile game with a similar name exists on Android and iOS, but TechTudo describes it as "a different, simplified game".',
  },
  {
    question: 'How many achievements does the game have?',
    answer:
      'Steam lists 29 achievements, 11 of them rare. Twenty-six are publicly visible with descriptions and global completion rates; three are hidden. The full list with rates is on our achievements page.',
  },
  {
    question: 'Does Football Life Simulator support Steam Cloud saves?',
    answer:
      'Yes. Steam lists Cloud saves and Family Sharing as the game’s store features, alongside a single-player category. The 1.0.x patch notes also mention a disk-space check that blocks saving when the drive is nearly full, to protect careers from corruption.',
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
