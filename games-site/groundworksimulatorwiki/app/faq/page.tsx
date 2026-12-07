import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Groundwork Simulator FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// Verified Q&As — every answer carries an official or clearly-labelled source.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Groundwork Simulator come out?',
    answer:
      'It entered Early Access on October 22, 2026, for Windows and macOS. [Official]',
  },
  {
    question: 'How much is Groundwork Simulator?',
    answer:
      'The price is $24.99 at the time of writing. Early Access pricing can change as development continues. [Official]',
  },
  {
    question: 'What platforms is Groundwork Simulator on?',
    answer:
      'Windows and macOS. No console or mobile version is documented, so treat those as unavailable. [Official]',
  },
  {
    question: 'Is Groundwork Simulator single-player or co-op?',
    answer:
      'Both. The store lists Single-player, Multi-player, Co-op and Online Co-op. [Official]',
  },
  {
    question: 'How many players can play co-op?',
    answer:
      'Up to four — you plus three friends in online co-op. You can also run the whole operation solo. [Official]',
  },
  {
    question: 'Does it have crossplay or LAN support?',
    answer:
      'Not documented. The store lists Online Co-op only; crossplay and LAN play are unconfirmed. [Unconfirmed]',
  },
  {
    question: 'Is there a Groundwork Simulator demo?',
    answer:
      'No standalone demo is listed on the Steam store. The game is in open Early Access, so you can buy in and play the current build. [Official]',
  },
  {
    question: 'Does it support controllers, wheels and joysticks?',
    answer:
      'Yes. The store lists Full controller support plus DualShock and DualSense support, and patches added expanded steering-wheel and joystick support. [Official]',
  },
  {
    question: "What's on the Early Access roadmap?",
    answer:
      'Update 1 (in progress) adds a new map and story mode. Update 2 adds new vehicles and wash plants with deeper controls. Update 3 is the full release, with modding support and Map Studio. Features and timing may change. [Official]',
  },
  {
    question: 'Does Groundwork Simulator support mods or Steam Workshop?',
    answer:
      'Not yet. Modding support and modding tutorials are planned for the full-release update. There is no Steam Workshop support documented in the current build. [Official]',
  },
  {
    question: 'Is there a money cheat or creative mode?',
    answer:
      'There are no official cheat codes. The game does have a Creative mode that starts you with a large balance (and lets you pick USD, EUR or GBP), useful for testing builds without grinding. [Official]',
  },
  {
    question: 'What are the system requirements?',
    answer:
      'Windows: Windows 10, Intel Core i5-8400 / Ryzen 5 2600, 16 GB RAM, GTX 1070 8 GB, 10 GB storage. Mac: Apple M4, 16 GB RAM, macOS Tahoe or later. The store notes the soil and water physics are CPU-heavy. [Official]',
  },
  {
    question: 'Are there Groundwork Simulator codes?',
    answer:
      'No. It is a paid game with no redeemable codes, so any "codes" page is not describing this game. [Official]',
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
