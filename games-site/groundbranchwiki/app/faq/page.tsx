import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'GROUND BRANCH FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did GROUND BRANCH release?',
    answer:
      'Version 1.0 released on 16 July 2026. The game had been in early access before that, and the V1.0 update is Build Update #064 — the baseline every later patch builds on.',
  },
  {
    question: 'Who develops GROUND BRANCH?',
    answer:
      'BlackFoot Studios develops it and MicroProse Software publishes it; MicroProse is also credited as a developer on the Steam page. The team includes developers of the original Rainbow Six and Ghost Recon games.',
  },
  {
    question: 'What platforms is GROUND BRANCH on?',
    answer:
      'Windows only. The Steam store page lists Windows and marks Mac and Linux as unsupported, and no console version has been announced in any official update.',
  },
  {
    question: 'Is GROUND BRANCH coming to PS5 or Xbox?',
    answer:
      'No console release has been announced. Every official announcement reviewed for this page covers PC builds only, so a console date cannot be given.',
  },
  {
    question: 'How much does GROUND BRANCH cost?',
    answer:
      'Pricing is regional. The Steam China store page showed ¥90 when checked on 12 November 2026; the official material does not list a US price, so check the store page for your region.',
  },
  {
    question: 'What are the system requirements?',
    answer:
      'The official announcements reviewed here do not reproduce a requirements table, so this site does not list one rather than guess. The Steam store page carries the current minimum and recommended specs.',
  },
  {
    question: 'Does GROUND BRANCH work on Steam Deck?',
    answer:
      'Valve has not marked a Steam Deck compatibility rating in the material reviewed, and the store page lists Windows only. Treat Steam Deck play as unverified rather than supported or unsupported.',
  },
  {
    question: 'Is GROUND BRANCH multiplayer?',
    answer:
      'Yes. Operations can be played offline solo, online solo, or online co-op, and PvP and Quick Missions are online modes. The official notes do not state a maximum player count.',
  },
  {
    question: 'Is there friendly AI in Operations?',
    answer:
      'Not yet. Friendly AI was planned for Chapter 1 but the developers said in Intel Report #033 that it needs longer, so Operations stays solo or human co-op through V1.1.0.',
  },
  {
    question: 'What is in V1.1.0 / Chapter 1?',
    answer:
      'Intel Report #034 scheduled V1.1.0 for 12 November 2026 on Unreal Engine 4. It adds the Persian Gulf hotspot with three missions on Tanker, Rig and Docks, per-hotspot Ready Rooms, civilian AI and capturable HVTs.',
  },
  {
    question: 'When is the Unreal Engine 5 version?',
    answer:
      'No date. Intel Report #034 announced a migration to Unreal Engine 5.8 as a near-future project and stated plainly that V1.1.0 still ships on UE4.',
  },
  {
    question: 'Can you mod GROUND BRANCH?',
    answer:
      'Yes. Quick Create builds non-asset mods inside the game and uploads them to the Workshop, and the free Mod Kit from the Epic store handles asset mods — currently weapon mods only.',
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
