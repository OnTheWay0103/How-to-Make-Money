import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Silica FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Is Silica out of Early Access?',
    answer:
      'Yes. Silica left Early Access and launched version 1.0 on 2026-11-03, after more than three years in Early Access. The 1.0 update added the voiced Centauri campaign, a 3D war globe, save-anywhere, 1v1 matchmaking, and Steam Workshop support.',
  },
  {
    question: 'How much does Silica cost?',
    answer:
      'Silica costs $24.99 on Steam as a one-time purchase. That is the list price shown on the Steam store page (appid 1494420).',
  },
  {
    question: 'What platforms is Silica available on — PS5, PS4, or Steam Deck?',
    answer:
      'Silica is listed as a Windows PC game sold on Steam (appid 1494420); the store page lists no PlayStation, Xbox, or Switch version. Our sources do not include a Steam Deck compatibility rating, so Deck performance is unconfirmed.',
  },
  {
    question: 'Does Silica have co-op, and how many players can play together?',
    answer:
      'Yes. Steam lists Online Co-op, and the game has a co-op Strategy mode where players face AI at a selectable difficulty. The store page does not publish a hard maximum player count, so an exact player cap is not confirmed.',
  },
  {
    question: 'Is Silica crossplay?',
    answer:
      'Silica is listed as a Windows PC game, so in practice crossplay means Steam PC players playing together. The store page lists no console version, so there is no evidence of console crossplay.',
  },
  {
    question: 'What are the factions in Silica?',
    answer:
      'Silica has three factions fighting over the planet Baltarus: two human armies, Sol and Centauri, plus the Aliens. The human side harvests Balterium from silica crystal fields, while the Aliens are the territorial third faction.',
  },
  {
    question: 'Does Silica support Steam Workshop and mods?',
    answer:
      'Yes. Steam Workshop support shipped with the 1.0 update, and Steam Workshop is listed among the game’s Steam features. Workshop items are subscribed through Steam.',
  },
  {
    question: 'What are the system requirements for Silica?',
    answer:
      'Minimum: Windows 10 64-bit, Intel i5-7400 at 3 GHz or AMD equivalent, 16 GB RAM, GeForce GTX 970 or Radeon RX 570, DirectX 11, and 48 GB of storage. Recommended: Windows 10/11 64-bit, i5-10400 or AMD equivalent, 32 GB RAM, GTX 1080 or RX 5700, and 48 GB of storage.',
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
