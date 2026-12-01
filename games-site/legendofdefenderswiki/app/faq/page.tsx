import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Legend of Defenders FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Legend of Defenders release?',
    answer:
      'It released on 2 November 2026 on Steam. The Steam AppDetails payload checked on 2 December 2026 lists that date, the developer KaiPlay Studio and the publisher Gamersky Games.',
  },
  {
    question: 'Which platforms can run Legend of Defenders?',
    answer:
      'Windows through Steam only. Steam marks macOS and Linux as unsupported as of 2 December 2026. There is no Android, iOS, PlayStation, Xbox or Switch version, and no port has been announced.',
  },
  {
    question: 'Does Legend of Defenders have multiplayer or co-op?',
    answer:
      'No. Steam lists Single-player only, and the official description calls it a pure single-player experience. There is no co-op, PvP, trading or online leaderboard mode.',
  },
  {
    question: 'Is Legend of Defenders free to play?',
    answer:
      'No. It is buy-to-play with zero in-app purchases, as stated on the store page. The CN store listed the base game at ¥54 on 2 December 2026. Two DLC entries exist: a free Halloween Castle skin and the cosmetic Supporter Pack.',
  },
  {
    question: 'What languages does Legend of Defenders support?',
    answer:
      'The Steam AppDetails payload checked on 2 December 2026 lists seven: English, Simplified Chinese, Traditional Chinese, Japanese, Korean, Russian and Portuguese (Brazil). The store page is the authoritative list, since a patch can add a language.',
  },
  {
    question: 'Does the demo save carry into the full game?',
    answer:
      'Yes. The demo ran from 1 October 2026 to launch, and the developers stated on 28 and 31 October that demo saves carry directly into the release build. Playtest saves from before the demo did not carry over, because the demo changed the save data structure.',
  },
  {
    question: 'Can you play Legend of Defenders offline?',
    answer:
      'The game is single-player and its idle income continues while you are away, but Steam is the delivery platform. The store page advertises offline accumulation rather than an offline-only mode, so treat Steam availability as part of the setup.',
  },
  {
    question: 'Is there a level cap in Legend of Defenders?',
    answer:
      'No cap has been published. Heroes, turrets and the castle keep levelling, and enemies scale with them, so a run ends when your build stalls rather than at a fixed level. This is community-observed behaviour, not an official number.',
  },
  {
    question: 'Does Legend of Defenders have Steam Deck support?',
    answer:
      'Valve had not issued a Steam Deck compatibility rating for the game as of 2 December 2026. The day-one hotfix fixed a bug that blocked saving on Steam Deck, so it has been tested there, but no formal rating is published.',
  },
  {
    question: 'Does Legend of Defenders have mods or Steam Workshop?',
    answer:
      'No. Steam lists no Workshop support and the game has no mod tools. The store page features are Single-player, Steam Achievements, Steam Cloud, Family Sharing, custom volume controls and a mouse-only option.',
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
