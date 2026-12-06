import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Booster Pack Heroes FAQ: Buying & Platforms',
  description:
    "Booster Pack Heroes FAQ — release date, price, Steam Deck status, iOS and Android support, multiplayer, review score, and how long the campaign runs.",
};

// Verified Q&As. Sources are the Steam store page (app 4618570),
// booster-pack-heroes.wiki/platforms, and howtovideogame.com mobile and
// how-long-to-beat guides, all fetched 2026-12-07. Unconfirmed claims are
// worded as unconfirmed instead of stated as fact.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Booster Pack Heroes release?',
    answer:
      'Booster Pack Heroes released on November 10, 2026. The Steam version supports Windows and macOS, and the iOS and Android versions launched the same day.',
  },
  {
    question: 'How much does Booster Pack Heroes cost?',
    answer:
      'It is $9.99 in the US at full price, with a $6.99 launch discount that ran through November 24, 2026. It is a one-time purchase with no ads and no mandatory microtransactions. An optional cosmetic Supporter Pack adds a golden tower skin and a Squire crown with no gameplay effect.',
  },
  {
    question: 'Is Booster Pack Heroes multiplayer?',
    answer:
      'No. It is a single-player incremental auto-battler. The Steam store page lists no co-op, PvP, or multiplayer modes. It does support Steam Cloud and Family Sharing.',
  },
  {
    question: 'Is Booster Pack Heroes on Steam Deck?',
    answer:
      'Valve rates it Playable rather than Verified. The main caveat is small interface text, and the store listing shows a mouse-only option. Patch 1.0.35D improved Steam Deck and gamepad handling.',
  },
  {
    question: 'Is Booster Pack Heroes on iOS and Android?',
    answer:
      'Yes. It launched on iPhone, iPad, and Android on November 10, 2026, the same day as Steam. iOS requires 15.0 or later and the download is roughly 500 MB. The publisher says the mobile version is identical to Steam and costs the same.',
  },
  {
    question: 'Does mobile progress carry over to PC?',
    answer:
      'That is not confirmed. The sources confirm Steam Cloud for moving a run between a desktop PC and a Steam Deck, but they do not confirm cross-progression between mobile and PC. Treat them as separate saves unless you can verify otherwise.',
  },
  {
    question: 'How long is Booster Pack Heroes?',
    answer:
      'The developer estimates at least 7 hours for the 14-chapter main campaign, depending on pack luck. A full achievement completion is estimated at about 8–10 hours because of the collection and milestone grinds.',
  },
  {
    question: 'What is the review score?',
    answer:
      'On Steam the game shows "Overwhelmingly Positive" with 95% of 2,470 user reviews positive at the time of writing. Review scores change over time, so treat that as a snapshot.',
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
