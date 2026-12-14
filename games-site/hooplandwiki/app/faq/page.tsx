import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Hoop Land FAQ: Price, Platforms, Multiplayer and More',
  description:
    'Hoop Land answers: release date, price, platforms, local vs online multiplayer, cloud saves, Steam Workshop, free mobile Franchise and how much content the game ships.',
};

// Verified Q&As. Every answer is backed by the Steam store page or Koality Game's
// official site (see keyword-results/hoopland-sources.md). Anything not published
// is marked [Unconfirmed] rather than guessed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Hoop Land release?',
    answer:
      'Hoop Land left Steam Early Access with its full 1.0 release on December 10, 2026, as version 1.20. It had been in Early Access since October 21, 2025, and the full release rolled out on Steam, iOS and Android together.',
  },
  {
    question: 'How much does Hoop Land cost?',
    answer:
      'On Steam it is $14.99 USD, discounted 10% to $13.49 through January 4. On mobile, Franchise Mode is free with no ads or microtransactions, and a Premium Edition unlocks additional modes and features. The developer has said the Steam price will not change after Early Access and future content is free.',
  },
  {
    question: 'What platforms is Hoop Land on?',
    answer:
      'Hoop Land is available on Steam for PC, plus iOS and Android. It is Steam Deck Verified. The college and pro leagues are linked inside the same season save across all versions.',
  },
  {
    question: 'Does Hoop Land have online multiplayer?',
    answer:
      'No. The Steam page lists "Single and local multiplayer" only, with tags for Multiplayer, Co-op, PvP and Local/Split Screen. No online multiplayer is advertised, so multiplayer is same-screen or couch play.',
  },
  {
    question: 'Does Hoop Land support cloud saves or cross-save?',
    answer:
      'The Steam version supports cloud saves. Cross-platform save syncing between PC and mobile is not confirmed by the developer, so treat PC-to-mobile progress transfer as [Unconfirmed] until officially stated.',
  },
  {
    question: 'Does Hoop Land support Steam Workshop?',
    answer:
      'Yes. The Steam version supports Steam Workshop, including sharing and importing custom leagues and custom draft classes. Console-style mods on mobile are not part of the Workshop ecosystem.',
  },
  {
    question: 'How much content does Hoop Land have?',
    answer:
      'Hoop Land ships five modes — Exhibition, Franchise, Career, Campus and Commissioner — plus full college and pro league customisation, a linked college-to-pro progression and multi-season simulation. The developer does not publish a fixed hour count, so any specific playtime figure is [Unconfirmed].',
  },
  {
    question: 'Is Franchise Mode free on mobile?',
    answer:
      'Yes. Franchise Mode is free on mobile with no ads or microtransactions, which makes it the recommended entry point for learning team management. Other modes and features may require the Premium Edition upgrade.',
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
