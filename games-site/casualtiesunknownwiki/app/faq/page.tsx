import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Casualties: Unknown FAQ — Release Date, Price, Platforms',
  description:
    'Casualties: Unknown FAQ: 9 November 2026 release date, $22.99 price, Windows-only platforms, free five-layer demo, single-player only, and whether codes exist.',
};

// Every answer is backed by the Steam store page (appid 4576490), the demo page
// (4576510) or an official Steam announcement. Community-only claims are worded
// as such, and unpublished values are marked [Unconfirmed] instead of guessed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Casualties: Unknown?',
    answer:
      'Casualties: Unknown is a first-person cave-exploration survival simulation developed by Orsoniks and published by Oro Interactive. You play a manufactured experiment sent underground to retrieve lost cargo, descending a cave system while managing a fully simulated body: limbs, blood volume, heart rhythm, oxygen and brain integrity. The full release has 11 layers, three characters and three endings.',
  },
  {
    question: 'When does Casualties: Unknown release?',
    answer:
      'The full game launches on 9 November 2026 at 15:00 CET on Steam. The developer confirmed the date and time in the official "Casualties: Unknown Launches November 9th" announcement on 15 October 2026. Before that date, the free demo is the only playable version.',
  },
  {
    question: 'How much does Casualties: Unknown cost?',
    answer:
      'The Steam store page lists the game at $22.99 with a 15% launch discount. It is a buy-to-play title: there are no microtransactions, no in-game currency and no code redemption system, which is why no promo codes exist for it.',
  },
  {
    question: 'Is there a free demo?',
    answer:
      'Yes. The demo is free on Steam (appid 4576510), launched on 20 April 2026, and contains 5 of the game’s 11 layers. The developer has stated the demo will not be updated after the full release, so it stays a five-layer build even after 9 November.',
  },
  {
    question: 'Which platforms is it on?',
    answer:
      'Windows PC via Steam. The store page lists Windows as the only supported operating system, and no PlayStation, Xbox or Switch version has been announced. Steam Deck compatibility has not been published, so treat handheld performance as [Unconfirmed] until players test the release build.',
  },
  {
    question: 'Does Casualties: Unknown have multiplayer or co-op?',
    answer:
      'No. The store page lists Single-player and Family Sharing only, and no official announcement mentions a networked mode. A community mod called Casualties: Together adds online co-op to the demo, but it is unofficial, built on BepInEx, and its compatibility with the 9 November release is [Unconfirmed].',
  },
  {
    question: 'Are there codes or cheat codes?',
    answer:
      'There are no redeemable codes. What the game does have is a debug console, opened with the backtick key, with commands for healing, spawning items, teleporting and skipping layers. Console behaviour may change in the release build, so commands are documented against demo 7.0.1 and marked [Unconfirmed] for 1.0.',
  },
  {
    question: 'How long is the game?',
    answer:
      'Not published. Neither the store page nor any official announcement states a completion time, and the demo only covers five of eleven layers. Any hours figure you see before 9 November is an estimate rather than a developer statement.',
  },
  {
    question: 'How many layers, endings and characters are there?',
    answer:
      'The full release has 11 layers, three endings and three playable characters, per the launch announcement. The September progress update describes the layers as ten main layers plus a short eleventh layer with an optional extra ending segment. Characters unlock in a chain: finish a run as the Experiment to unlock the Milky, then finish as the Milky to unlock the Dune.',
  },
  {
    question: 'Does it have Steam achievements?',
    answer:
      'Yes, 40 achievements are planned for the full release according to the launch announcement. The demo has no achievement list to inspect, and the developer has not said whether console command use blocks achievement unlocks, so that interaction is [Unconfirmed].',
  },
  {
    question: 'Is Simplified Chinese supported?',
    answer:
      'Yes for the demo. A dedicated announcement on 17 August 2026 confirmed Simplified Chinese was added to the demo with a credited translator. The full release language list has not been published, so other languages and the 1.0 Chinese build are [Unconfirmed].',
  },
  {
    question: 'Does it support mods?',
    answer:
      'Unofficially, yes. The game is a Unity title and Nexus Mods hosts a small mod section, including the Casualties: Together multiplayer mod. There is no official modding API or Steam Workshop support, and mods built for the demo may break with the release build.',
  },
  {
    question: 'What is Unchipped mode?',
    answer:
      'Unchipped is a challenge mode that removes the health chip and hides most body readouts, leaving you to judge your condition from moodles and behaviour. The 6.0 patch notes made infections visible even while Unchipped. The community wiki associates the mode with the better endings, but the exact conditions are not published.',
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
