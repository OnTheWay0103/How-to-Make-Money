import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'VOID/BREAKER FAQ: Platforms, Price, Demo and Game Pass',
  description:
    'VOID/BREAKER answered from official sources: PS5 and Xbox versions, release date, price, the removed demo, Steam Deck status and Game Pass availability.',
};

// Verified Q&As — every answer traces to a store page or an official announcement
// listed in keyword-results/voidbreaker-sources.md. Checked 2026-11-06.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did VOID/BREAKER come out?',
    answer:
      'Version 1.0 launched on 4 November 2026 on Steam, PlayStation 5 and Xbox Series X|S. The game had been in Steam Early Access since 19 August 2025.',
  },
  {
    question: 'Is VOID/BREAKER on PS5?',
    answer:
      'Yes. The PlayStation Store lists it with Platform: PS5, a release date of 11/4/2026 and a price of $29.99, with PS5 Pro Enhanced support and DualSense vibration and trigger effects.',
  },
  {
    question: 'Is VOID/BREAKER on Xbox and Game Pass?',
    answer:
      'Yes. The Xbox Store lists Xbox Series X|S, PC, Xbox Cloud Gaming and Handheld, with Xbox Play Anywhere. It is included in Game Pass Premium, PC Game Pass and Game Pass Ultimate; the Steam version is a separate purchase.',
  },
  {
    question: 'Why does Steam list only Windows?',
    answer:
      'Because that listing describes the Steam build. Steam\'s platform field is per-store, not a statement about every platform. The developer\'s site links to Steam, PlayStation, Xbox and Epic Games Store.',
  },
  {
    question: 'How much does VOID/BREAKER cost?',
    answer:
      'The base price is $29.99. At launch Steam and the Xbox Store showed a 40% discount to $17.99, while the PlayStation Store showed $29.99 with no discount. $17.99 is a limited promotion, not a new base price.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'Not any more. The free demo was taken down at the 1.0 launch to make way for the complete experience. On PS5, PlayStation Plus Premium subscribers can play a two-hour full game trial.',
  },
  {
    question: 'Is VOID/BREAKER multiplayer?',
    answer:
      'No. Steam lists Single-player, the PlayStation Store lists one player and the Xbox Store lists single player. There is no co-op and no crossplay.',
  },
  {
    question: 'Does VOID/BREAKER run on Steam Deck?',
    answer:
      'Yes. Steam\'s compatibility report returns the Verified test set: default controller configuration fully functional, glyphs matching the Deck, legible interface text and a performant default configuration.',
  },
  {
    question: 'How many zones and achievements are there?',
    answer:
      'Six zones: Early Access launched with zones 01 to 03, and updates added Zone 4, Zone 5 and Zone 6. Steam lists 80 achievements.',
  },
  {
    question: 'Is it on PS4 or Xbox One?',
    answer:
      'No. The PlayStation listing names PS5 only and the Xbox listing names Xbox Series X|S. No last-generation version has been announced.',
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
