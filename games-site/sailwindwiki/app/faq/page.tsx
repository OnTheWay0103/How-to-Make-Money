import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Sailwind FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Sailwind release?',
    answer:
      'Sailwind left Early Access with version 1.0 on 5 December 2026 according to the Steam store page. The developer announcement said 6 December, so the two official sources differ by a day, likely because of time zones and store rollout.',
  },
  {
    question: 'Does Sailwind have multiplayer?',
    answer:
      'No. Sailwind is single-player, with no official co-op, servers or Steam Workshop. Multiplayer exists only through the community BepInEx mod SailwindCoop; the mod and the game version must match on every player\'s machine.',
  },
  {
    question: 'What platforms is Sailwind on?',
    answer:
      'Sailwind is a Windows PC game on Steam. The store page lists Windows and Single-player with Family Sharing, and does not advertise console versions.',
  },
  {
    question: 'Where are the Sailwind save files?',
    answer:
      'On Windows: %USERPROFILE%\\AppData\\LocalLow\\Raw Lion Workshop\\Sailwind, with slot0.save through slot5.save. On Linux or Steam Deck the files sit inside the Proton prefix under compatdata/1764530. Steam Cloud is not supported, so back up the folder manually.',
  },
  {
    question: 'How big is the Sailwind map?',
    answer:
      'No official map size has been published. Community documentation describes multiple archipelagos and regions, including Al\'Ankh, Aestrin, the Emerald Archipelago and the Fire Fish Lagoon, each with its own weather and trade goods.',
  },
  {
    question: 'Does Sailwind have combat?',
    answer:
      'The store description focuses on realistic sailing physics, exploration, cargo missions, boat customization, fishing and cooking, and does not advertise a combat system. Sailwind is a sailing and trading simulator rather than a naval combat game.',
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
