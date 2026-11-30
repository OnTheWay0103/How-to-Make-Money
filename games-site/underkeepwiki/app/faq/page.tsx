import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Underkeep FAQ: Release, Price and Platforms',
  description:
    "Underkeep buyer FAQ — release date, price, Steam and GOG availability, multiplayer support, game length, languages, demo, DLC and the planned Switch port.",
};

// Every answer below is taken from the Steam store page / appdetails API, the
// developer's release announcement, or the Steam Deck compatibility report,
// all read on 2026-12-01. Community-sourced estimates are labelled as such.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When does Underkeep come out?',
    answer:
      'Underkeep released on 5 November 2026 for Windows PC. It is sold on Steam and GOG. The developer announced the date on 1 October 2026 and shipped on schedule.',
  },
  {
    question: 'How much does Underkeep cost?',
    answer:
      'The Steam price is $22.95 in USD, with regional pricing elsewhere (CNY 89.95 in the Chinese store when checked on 1 December 2026). There is one optional cosmetic DLC, the Supporter Pack, at $4.99.',
  },
  {
    question: 'Which platforms is Underkeep on?',
    answer:
      'Windows PC via Steam and GOG at launch. A Nintendo Switch version is planned for Q1 2027 according to the developer. No PlayStation or Xbox version has been announced, so treat those searches as unconfirmed.',
  },
  {
    question: 'Does Underkeep have multiplayer or co-op?',
    answer:
      'No. The store lists Single-player only. The four-hero party is controlled entirely by you; there is no online co-op, PvP or shared campaign.',
  },
  {
    question: 'How long is Underkeep?',
    answer:
      'Community reports put a normal playthrough at roughly 15–20 hours. HowLongToBeat polls (a small sample) list about 10 hours for the main story, 17–18 hours for main plus sides, and around 54 hours for completionists.',
  },
  {
    question: 'What languages does Underkeep support?',
    answer:
      'English, French, German, Spanish (Spain), Czech, Polish and Russian, with full controller support according to the developer’s release announcement.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'Yes. A separate demo app is still listed on the Steam store page. It was updated before launch to include most of the core systems, and it is the cheapest way to test whether grid movement and turn-based combat suit you.',
  },
  {
    question: 'Is Underkeep Steam Deck compatible?',
    answer:
      'Steam rates it Playable, not Verified. It runs, but the default controller layout is not fully functional, the glyphs do not match the Deck, and text input does not open the keyboard automatically.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer support and the questions that come up before buying — answered from official sources.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
      <p className="text-xs text-gray-500 mt-10 leading-relaxed">
        Sources: Steam store page and appdetails API for app 2411200; the developer announcement
        &ldquo;Release Date Revealed&rdquo;; the Steam Deck compatibility report; HowLongToBeat community polls.
        All read on 1 December 2026. Community estimates are labelled in the answer.
      </p>
    </div>
  );
}
