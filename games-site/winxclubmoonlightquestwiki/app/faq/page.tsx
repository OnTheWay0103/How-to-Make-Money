import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Winx Club - Moonlight Quest FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Winx Club - Moonlight Quest release?',
    answer:
      'Balio Studio released the game on November 29–30, 2026. Steam\'s API timestamp is November 29, 2026 at 22:55 UTC, while the official trailer and launch post say November 30, 2026 worldwide. It is the same moment in different time zones.',
  },
  {
    question: 'How much does Winx Club - Moonlight Quest cost?',
    answer:
      'The standard digital price is $39.99 USD (Steam API, 2026-12-18). Launch coverage reports a 15% launch discount to about $33.99 on PlayStation Store and Nintendo eShop until December 15, 2026, and £33.49 on Xbox. A Bloom Cardix outfit was offered as a pre-order/launch bonus.',
  },
  {
    question: 'What platforms is Winx Club - Moonlight Quest on?',
    answer:
      'PC via Steam, PlayStation 4 and 5, Xbox One and Xbox Series X|S, Nintendo Switch, and Nintendo Switch 2 (via the compatible Switch version). No Game Pass listing or physical edition has been announced as of December 18, 2026.',
  },
  {
    question: 'Does Winx Club - Moonlight Quest have multiplayer or co-op?',
    answer:
      'The story campaign is single-player as Bloom. The Magic Challenge mode supports up to 4 players locally (PlayStation 1–4, Xbox 2–4, Switch up to 4 with compatible controllers, Steam shared/split-screen). Steam also lists Remote Play Together. No native online matchmaking or console crossplay is confirmed.',
  },
  {
    question: 'Does Winx Club - Moonlight Quest have codes?',
    answer:
      'No. It is a paid $39.99 game with no code-redeem system in the Steam data or official announcements. Searches like "cloud tower code" and "the abandoned room code" appear to refer to in-game puzzle locks; as of December 18, 2026 no official source publishes their answers, so we mark them unconfirmed.',
  },
  {
    question: 'How long is the story in Winx Club - Moonlight Quest?',
    answer:
      'Balio Studio has not published a playtime figure. The official trailer lists more than 70 missions and quests across 8 regions, plus 32 challenges in 4 game modes and 24 characters for Magic Challenge. Media and player reviews describe the main story as roughly 5–10 hours (community-reported).',
  },
  {
    question: 'Which languages and voice-overs does the game support?',
    answer:
      'Steam lists 26 supported languages. Full voice-over is available in English, French, Italian, Russian and Brazilian Portuguese, as confirmed by the official October 15, 2026 post. The voice acting was the most common launch complaint, and patch 1.0.5 remastered voice lines and rebalanced the mix.',
  },
  {
    question: 'Is Winx Club - Moonlight Quest on Steam Deck?',
    answer:
      'Steam Deck compatibility is listed as unknown or unverified as of December 18, 2026; no official Verified or Playable badge was found. Treat Steam Deck support as unconfirmed.',
  },
  {
    question: 'What is the review score of Winx Club - Moonlight Quest?',
    answer:
      'On December 18, 2026, Steam\'s API reports 531 reviews at 55% positive, labelled Mixed. Early launch coverage reported around 42% positive. Balio Studio apologised for dialogue, animation and technical issues on November 30 and has shipped patches 1.0.3, 1.0.4 and 1.0.5.',
  },
  {
    question: 'What content is coming after launch?',
    answer:
      'The November 30, 2026 launch post says future chapters will be dedicated to the different Winx, each with her own story, powers and new gameplay mechanics. No release dates have been announced for those chapters as of December 18, 2026.',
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
