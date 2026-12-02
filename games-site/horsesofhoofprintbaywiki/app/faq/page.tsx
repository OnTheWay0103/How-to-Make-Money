import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    "Horses of Hoofprint Bay FAQ — release date, price, platforms, single-player support, demo saves, mods and achievements, answered from official Steam sources.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Horses of Hoofprint Bay release?',
    answer:
      'It released on 4 November 2026 as a full launch. The developers said before launch that there would be no Early Access period and no feature roadmap.',
  },
  {
    question: 'How much does Horses of Hoofprint Bay cost?',
    answer:
      'Steam listed it at $26.99 USD when checked on 3 December 2026. Regional pricing and any discount vary by store region.',
  },
  {
    question: 'Which platforms can play it?',
    answer:
      'The Steam version supports Windows and Linux. The store payload lists no macOS version.',
  },
  {
    question: 'Is Horses of Hoofprint Bay multiplayer?',
    answer:
      'No. Steam lists it as a single-player game, with no co-op or online multiplayer mode.',
  },
  {
    question: 'Is there a free demo?',
    answer:
      'Yes. The demo is capped at 25 in-game days. October 2026 demo saves were designed to carry into release; the older February demo saves do not.',
  },
  {
    question: 'Does the game support mods or Steam Workshop?',
    answer:
      'There is no Steam Workshop. The store description says textures and text files can be edited to create custom palettes for horses and characters, which is a file-based modding route.',
  },
  {
    question: 'How many achievements does it have?',
    answer:
      'Steam lists 47 achievements. They cover training, competitions, breeding, sales, money milestones, prestige, estate upgrades and exploration.',
  },
  {
    question: 'What DLC is available?',
    answer:
      'The Supporter Pack adds a 50+ page digital art book, a printable and digital coloring booklet, and a Discord role. The soundtrack is sold separately.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, single-player support, demo saves and the questions that come up before buying — answered from official sources.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
