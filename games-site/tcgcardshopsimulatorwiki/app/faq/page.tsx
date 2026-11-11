import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'TCG Card Shop Simulator FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did TCG Card Shop Simulator leave Early Access?',
    answer:
      'The 1.0 update shipped in September 2026. The Steam store page lists the release date as September 14, 2026, while the official release-date announcement said "launching in 1.0 on September 15th" — the one-day gap is a timezone difference between the two documents, and both are official. Early Access itself began on September 15, 2024.',
  },
  {
    question: 'How much does TCG Card Shop Simulator cost?',
    answer:
      'The store price is $19.99. When we checked on November 12, 2026 it was 15% off at $16.99. Discounts rotate several times a year, so treat $19.99 as the list price and check the store page for the current number.',
  },
  {
    question: 'Does TCG Card Shop Simulator have multiplayer or co-op?',
    answer:
      'No. The Steam page lists the game as Single-player, and the official 1.0 FAQ states that Tetramon is only built to be played against NPCs and that there are no plans for multiplayer in the near future. Mods claiming to add multiplayer are community projects the developer does not support, and this site does not link or vouch for them.',
  },
  {
    question: 'Is there cross-save between consoles and Steam?',
    answer:
      'No. The official 1.0 FAQ says cross-save between consoles and Steam is not available. Saves do carry over from Early Access version 0.70 to 1.0 on the same platform, so you do not need to start a new shop.',
  },
  {
    question: 'Which platforms is it on?',
    answer:
      'On PC it is Windows only — macOS and Linux are not supported. The 1.0 update also launched on console platforms, ported by General Arcade, as described in the developer’s 1.0 message. The store page does not publish a console SKU price list, so we do not quote console prices.',
  },
  {
    question: 'Are there codes, cheat codes, or redeem codes?',
    answer:
      'No. TCG Card Shop Simulator is a single-player shop simulation with no code-entry system, and the developer has never published a code list. Searches like "multiplayer redeem code" come from a misunderstanding of what the game is; there is nothing to redeem.',
  },
  {
    question: 'Is there any DLC?',
    answer:
      'As of November 12, 2026 the Steam store lists no DLC for the game. The developer has said post-1.0 updates are planned, and free updates have historically added the big features (card grading, workers, tournaments, the playable TCG, the Ascension expansion), not paid packs.',
  },
  {
    question: 'When can I play the card game myself?',
    answer:
      'Not from the first minute. The Workbench, which holds both the rulebook and the deck editor, unlocks at shop level 7. Once it is open, approach a customer waiting at a play table and press right mouse button or the gamepad’s right face button to start a 3–5 minute match while the shop keeps running.',
  },
  {
    question: 'Does it support controllers?',
    answer:
      'Yes — the store page lists full controller support, plus Steam Achievements and Steam Trading Cards. Steam Deck compatibility is not stated on the store page, so we cannot confirm a rating for it.',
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
