import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Godzilla: Destroy All Monsters Melee Remastered FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Godzilla: Destroy All Monsters Melee Remastered come out?',
    answer:
      '3 November 2026, on Godzilla Day. The Switch digital version launched in Japan and select Asian markets on 5 November at 00:00 JST. Source: Atari press release.',
  },
  {
    question: 'What platforms and price?',
    answer:
      'PS5, Xbox Series X|S, Steam, Nintendo Switch and Nintendo Switch 2. Digital is $29.99 on every platform; physical editions are $29.99 on PS5 and $39.99 on Switch 2 as a full cartridge. Source: Atari press release.',
  },
  {
    question: 'How many monsters are playable?',
    answer:
      'Twelve. Four are available from the start — Heisei Godzilla, Anguirus, Megalon and Gigan — and eight are unlocked through the G-Force Lab with Research Points.',
  },
  {
    question: 'How do unlocks work?',
    answer:
      'Read a Rumor in the G-Force Lab, complete its condition to reveal a Research Project, set the project active, then earn Research Points in any mode. Only one project earns points at a time; Atari calls it "a streamlined point-based unlock and upgrade system".',
  },
  {
    question: 'Does it have online multiplayer?',
    answer:
      'Yes. The official press release confirms "online matchmaking", and local four-player play is also included. Crossplay between platforms is unconfirmed — we found no official statement either way.',
  },
  {
    question: 'Is it a remake or a remaster?',
    answer:
      'A rebuild with 99 percent mechanical fidelity to the 2002 GameCube game, plus weather, day/night toggles, online play, modern controls and a currency-based unlock system.',
  },
  {
    question: 'What is different from the original roster?',
    answer:
      'The remaster keeps 12 monsters but replaces the 1993 Mechagodzilla 2 design with the 1974 Showa Mechagodzilla. Kiryu, previously an Xbox-only addition, is available on every platform.',
  },
  {
    question: 'Are there DLC monsters?',
    answer:
      'None announced as of 5 November 2026. The paid Digital Deluxe Upgrade adds skins, a stage and a filter — not fighters.',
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
