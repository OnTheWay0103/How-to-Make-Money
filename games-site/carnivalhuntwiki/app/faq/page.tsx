import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Carnival Hunt FAQ: Buying & Multiplayer',
  description:
    'Carnival Hunt FAQ — release date, price, platforms, crossplay, player count, codes, demo and whether the game is still updated, answered from official sources.',
};

// Verified Q&As. Rules: every answer has a source; claims only the community
// supports are worded as such. See keyword-results/carnivalhunt-sources.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Carnival Hunt?',
    answer:
      'Carnival Hunt is a 5v1 first-person asymmetrical horror game. Five players become wind-up Bunnies who must manage noisy keys and escape an ever-changing carnival, while one player hunts them as the Carnival Monster. Both sides run on a wind-up charge that keeps ticking down. [Official]',
  },
  {
    question: 'When did Carnival Hunt release?',
    answer:
      'It entered Steam Early Access on 23 July 2026 and is still in Early Access as of 20 November 2026. There is no announced full 1.0 date. [Official]',
  },
  {
    question: 'How much does Carnival Hunt cost?',
    answer:
      'The Steam store lists $19.99 in the US and ¥77 in the CNY region; regional pricing varies. It is a paid game, not free to play. [Official]',
  },
  {
    question: 'What platforms is Carnival Hunt on?',
    answer:
      'The Steam store lists Windows only. No PS5, Xbox or Switch version has been announced, so treat console release-date questions as unanswered rather than confirmed. [Official]',
  },
  {
    question: 'Does Carnival Hunt have crossplay?',
    answer:
      'The store page lists Cross-Platform Multiplayer among the game categories, but the official material we checked does not spell out which storefronts or platforms that covers. Crossplay is officially advertised; the exact platform matrix is not published. [Official]',
  },
  {
    question: 'How many players are in a match?',
    answer:
      'Six: five Bunnies and one Carnival Monster. The 5v1 format is the core design, and the game also lets players set up custom matches to practise. [Official][Community]',
  },
  {
    question: 'Is there a Carnival Hunt demo?',
    answer:
      'The current Steam listing has no separate demo. The game is playable through Early Access instead, and older "demo" searches mostly point to the 2025 playtest period rather than a demo that exists today. [Official]',
  },
  {
    question: 'Is there a solo mode?',
    answer:
      'No solo or offline mode is documented. Players report using custom matches to practise alone or with a small group before queueing. Do not buy it expecting a single-player campaign. [Community]',
  },
  {
    question: 'Are there Carnival Hunt codes?',
    answer:
      'We found no redeem-code system in the Steam store page or any of the 30 official announcements. The launch bonus was a limited Bunny Mask for playing during the first three days, which is an in-game reward, not a code. [Official]',
  },
  {
    question: 'Is Carnival Hunt still being updated?',
    answer:
      'Yes. The official news feed shows patch notes through 13 September 2026, a new hunter (The Contortionist) on 26 October 2026, and a large milestone-rewards update on 5 November 2026. [Official]',
  },
  {
    question: 'Is Carnival Hunt dead? How many people play it?',
    answer:
      'Steam\'s official API reported 136 concurrent players at 04:24 CST on 20 November 2026, which is a snapshot, not an average. Community reports in late October and November describe queue times of roughly one to five minutes as a Bunny and one to three as a hunter, longer at night. A small population is real; whether that makes it unplayable depends on your region and time. [Official][Community]',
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
