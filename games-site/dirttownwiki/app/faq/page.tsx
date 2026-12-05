import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Dirt Town FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Dirt Town come out?',
    answer:
      'Dirt Town entered Early Access on December 4, 2026 for Windows and macOS. [Official]',
  },
  {
    question: 'How much is Dirt Town?',
    answer:
      'The base price is $24.99, with a 20% launch discount to $19.99 through December 18, 2026. Early Access pricing can change after the discount ends. [Community-reported store data]',
  },
  {
    question: 'What platforms is Dirt Town on?',
    answer:
      'Windows and macOS. No console or mobile version has been announced. [Official]',
  },
  {
    question: 'Does Dirt Town have multiplayer?',
    answer:
      'Yes. The store lists Single-player, Multi-player, Co-op and Online Co-op, with up to four players online. [Official]',
  },
  {
    question: 'Is Dirt Town crossplay?',
    answer:
      'Not documented. The store confirms Windows and macOS but makes no crossplay claim, so cross-platform play is unconfirmed. [Unconfirmed]',
  },
  {
    question: 'Is there a Dirt Town demo?',
    answer:
      'A free demo ran before Early Access and was well received. The Early Access build keeps Flower Hill as its tutorial map but raises the objective payouts. [Community]',
  },
  {
    question: 'How many machines are in Dirt Town?',
    answer:
      'Twelve machines shipped in Early Access, including excavators, dozers, loaders, haulers, a roller, a screener and a dirt bike. Four more exist in the game files but are not available. [Community]',
  },
  {
    question: 'Does Dirt Town support mods or Steam Workshop?',
    answer:
      'No official mod support or Steam Workshop is documented. Treat mods as unsupported for now. [Unconfirmed]',
  },
  {
    question: 'How many achievements does Dirt Town have?',
    answer:
      'Community guides count 18 Steam achievements. Check your Steam library for the current list. [Community]',
  },
  {
    question: 'Does Dirt Town support controllers?',
    answer:
      'Yes. Keyboard and mouse, Xbox and PlayStation controllers, dual joysticks and steering wheels are all reported to work; dual joysticks are recommended for excavator control. [Community]',
  },
  {
    question: 'Is there cloud saving?',
    answer:
      'Steam Cloud and Family Sharing are listed on the store page. The game also autosaves every five minutes with five backups. [Official][Community]',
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
