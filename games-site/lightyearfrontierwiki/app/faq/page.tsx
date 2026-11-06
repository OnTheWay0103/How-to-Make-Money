import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Lightyear Frontier FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Lightyear Frontier release?',
    answer:
      'The 1.0 build released on 4 November 2026. The game had been in Early Access since 19 March 2024, so the launch ended roughly two years and seven updates of Early Access.',
  },
  {
    question: 'How much does Lightyear Frontier cost?',
    answer:
      'The standard price is $29.99 / €29.99 / £23.49. At the time of writing the Steam store shows a 20% discount, bringing it to $23.99. Discounts are time-limited, so check the store page for the current price.',
  },
  {
    question: 'What platforms is Lightyear Frontier on?',
    answer:
      'Windows PC via Steam and Xbox Series X|S. The Steam platform data lists Windows only, with no Mac or Linux build.',
  },
  {
    question: 'Is Lightyear Frontier on PS5 or Switch 2?',
    answer:
      'No. The developers say they have seen the demand and are looking into porting to other platforms, but nothing is confirmed. There is no PS5 or Switch 2 release date.',
  },
  {
    question: 'Is Lightyear Frontier on Xbox Game Pass?',
    answer:
      'No longer. It launched into Early Access on Xbox Game Pass in March 2024 and left the service on 15 March 2026. The 1.0 release is a purchase on Steam and Xbox.',
  },
  {
    question: 'Is there a Lightyear Frontier demo?',
    answer:
      'There is no public demo currently listed on Steam. The original Steam Next Fest demo was removed on 8 October 2024. A 1.0 beta ran on the Steam beta branch in September 2026, but it required owning the game.',
  },
  {
    question: 'Does Lightyear Frontier have multiplayer and crossplay?',
    answer:
      'Yes. It supports single-player and online co-op for up to four players total, and Steam lists Cross-Platform Multiplayer, so Steam and Xbox players can share a world. No split-screen mode is listed.',
  },
  {
    question: 'Does Lightyear Frontier support mods?',
    answer:
      'The developers have not announced official mod support. The Steam store lists Achievements, Cloud and Family Sharing but not Steam Workshop, and no official mod menu or installer is documented.',
  },
  {
    question: 'Can I transfer my save from Xbox to Steam?',
    answer:
      'Not as a direct file transfer. You create a Shared copy on Xbox, host it, and join it from Steam with the invite code. World progression carries over, but personal inventory, loadouts, Mech Parts and Mods do not.',
  },
  {
    question: 'Should I start a new save for 1.0?',
    answer:
      'The official FAQ recommends it for a more natural and better-flowing experience because balance and progression changed. Old saves still work, and the new achievements work on them.',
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
