import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "MONOMOON FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// Verified Q&As. Facts come from the Steam appdetails API, the official
// Gamespress release, and the Steam store page, all fetched 2026-12-04.
// Community-only claims are labelled in the guide sources, not here.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did MONOMOON release?',
    answer:
      'MONOMOON released on November 11, 2026 for PC via Steam. Some Japanese outlets list November 12 because of the time-zone difference; the Steam release date is November 11, 2026.',
  },
  {
    question: 'How much does MONOMOON cost?',
    answer:
      'The official list price is $11.99 USD, with a 10% launch discount. Regional pricing varies by storefront and currency, so check your own Steam page for the local amount.',
  },
  {
    question: 'What platforms is MONOMOON on?',
    answer:
      'MONOMOON is on PC via Steam (Windows). Mac and Linux are not supported according to the Steam appdetails. Controllers are supported, but keyboard and mouse are recommended.',
  },
  {
    question: 'Is MONOMOON on Switch, PS5, or Xbox?',
    answer:
      'No Nintendo Switch, PS5, or Xbox version has been announced as of December 4, 2026. The official release and store pages list PC/Steam only.',
  },
  {
    question: 'How long is MONOMOON?',
    answer:
      'The Steam store page says roughly 10 hours for the main path. The official press release says 10–15 hours, and the game continues past the credits with deeper puzzles and secrets.',
  },
  {
    question: 'Does MONOMOON have combat?',
    answer:
      'No. MONOMOON has no combat. Creatures are obstacles, tools, or puzzle elements, and progress comes from solving puzzles and understanding the world.',
  },
  {
    question: 'Does MONOMOON have multiplayer or co-op?',
    answer:
      'No. MONOMOON is a single-player game. The Steam categories list Single-player and do not list Multi-player, Co-op, or Online PvP. The developers encourage comparing notes with friends outside the game.',
  },
  {
    question: 'Is MONOMOON Steam Deck Verified?',
    answer:
      'Yes. Steam Deck tracking lists MONOMOON as Verified. The game recommends keyboard and mouse, but the default Steam Deck controls and text are supported.',
  },
  {
    question: 'How many achievements does MONOMOON have?',
    answer:
      'MONOMOON has 15 Steam achievements. They cover the main progression milestones plus optional content such as relics and the Seeker.',
  },
  {
    question: 'Who developed MONOMOON?',
    answer:
      'MONOMOON was developed and published by Gentle Giant, the independent studio behind Spiritfall. The studio describes MONOMOON as a "metroidbrainia" — a metroidvania gated by knowledge rather than abilities.',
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
