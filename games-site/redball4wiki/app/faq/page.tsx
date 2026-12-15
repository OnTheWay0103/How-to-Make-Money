import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Red Ball 4 FAQ: Release Date, Price, Platforms and Modes',
  description:
    'Red Ball 4 FAQ answering release date, price, platforms, multiplayer, level count, achievements, codes, Steam Deck and version differences.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Red Ball 4 release on Steam?',
    answer:
      'Red Ball 4 launched on Steam on December 6, 2026, according to the Steam store page and appdetails API for appid 5030470. The game originally released on mobile in 2014, as the Steam store description states. The exact 2014 month and day are not given on the official Steam page.',
  },
  {
    question: 'How much does Red Ball 4 cost? Is it free?',
    answer:
      'Red Ball 4 costs $4.99 USD on Steam (¥19.00 CNY in the default store region checked on December 15, 2026). The developer site rbdynamics.games also links to free mobile and browser versions on Google Play, the App Store, Amazon, Poki and Yandex Games; their ads or in-app purchases differ by store.',
  },
  {
    question: 'What platforms is Red Ball 4 on?',
    answer:
      'Steam lists Windows and macOS (Windows 10 x64 and macOS 15 minimum). Linux is not listed. No official PS5, Xbox Series X|S or Nintendo Switch listing was found on December 15, 2026, so console availability is unconfirmed.',
  },
  {
    question: 'What are the Red Ball 4 system requirements?',
    answer:
      'Windows minimum: Windows 10 (x64), 2.0 GHz dual-core processor, 4 GB RAM, Intel HD Graphics and 1 GB available space. macOS minimum: macOS 15, Apple M1 or Intel Core M, 4 GB RAM, any graphics and 500 MB space. Both require a 64-bit processor and operating system.',
  },
  {
    question: 'Does Red Ball 4 have multiplayer or co-op?',
    answer:
      'No. The Steam categories list Single-player only, with no Multi-player, Co-op, Shared/Split Screen or Remote Play Together categories. Steam Leaderboards are asynchronous score rankings rather than live multiplayer, and Family Sharing is library access for family accounts.',
  },
  {
    question: 'How many levels and worlds are in Red Ball 4?',
    answer:
      'Steam lists 75 handcrafted levels. Community wikis divide them into five worlds of 15 levels each: Green Hills (1-15), Deep Forest (16-30), Box Factory (31-45), Lunar Space Station / Battle for the Moon (46-60) and Mine Cave / Into the Caves (61-75), each ending in a boss at levels 15, 30, 45, 60 and 75.',
  },
  {
    question: 'How many achievements does Red Ball 4 have?',
    answer:
      'Red Ball 4 has 80 Steam Achievements, none of them marked hidden. They include five Episode - Perfect achievements for collecting all gold medals in each episode and five Episode - Champion achievements for getting all gold clocks.',
  },
  {
    question: 'Does Red Ball 4 have codes or cheats?',
    answer:
      'No official redeem codes or cheat codes are documented. Red Ball 4 is a single-player buy-to-play release, and the Steam achievement list contains no unlock-all or code feature. Search terms like "red ball 4 html code" or "source code" do not refer to in-game codes.',
  },
  {
    question: 'Is Red Ball 4 Steam Deck verified?',
    answer:
      'No Steam Deck compatibility rating was shown in the Steam API or store page checked on December 15, 2026, so Steam Deck status is unconfirmed. The store does list Full controller support, a Keyboard Only Option and Playable without Timed Input.',
  },
  {
    question: 'Does Red Ball 4 support mods or Steam Workshop?',
    answer:
      'No Steam Workshop category is listed for Red Ball 4, and no official mod support has been announced. Community-made mods or multiplayer mods are not official and should be treated as unconfirmed.',
  },
  {
    question: 'Is there a Red Ball 4 Episode 6 or Volume 7?',
    answer:
      'No official Episode 6 or Volume 7 release was found on the Steam store, Steam News API or developer site as of December 15, 2026. The Steam version contains 75 levels across five chapters, and community talk of a scrapped Episode 6 is unverified.',
  },
  {
    question: 'What is the difference between the Steam, Cool Math Games and Poki versions?',
    answer:
      'The Steam version is the paid release with 80 achievements, Steam Cloud, Stats and Steam Leaderboards. The developer site links to a free Poki browser version and mobile apps; other portals host browser builds whose exact level count and features are unconfirmed. Saves are not documented as transferable between versions.',
  },
  {
    question: 'Does Red Ball 4 have DLC or updates?',
    answer:
      'No DLC or season pass is listed on the Steam store, and the Steam News API returned zero news items on December 15, 2026. No official update schedule or patch notes have been published yet; any future update date is unconfirmed.',
  },
  {
    question: 'Is Red Ball 4 worth buying?',
    answer:
      'As of December 15, 2026 the Steam store showed 141 user reviews and a 97% positive score, labelled Very Positive. Reviewers often mention nostalgia for the 2014 original and the HD presentation. Official playtime figures are not published.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer, levels, achievements and versions — answered from official Red Ball 4 sources checked December 15, 2026.
      </p>
      <FAQ items={FAQ_ITEMS} />
      <div className="mt-10 pt-6 border-t border-[#1d3038] text-xs text-gray-500 space-y-1">
        <p>
          Sources: Steam store page and appdetails API for appid 5030470, Steam achievement stats page and global achievement percentages API, Steam News API (0 items), and the developer site rbdynamics.games, all checked 2026-12-15. Community world names and medal details are labelled as Community in the guides.
        </p>
        <p>
          Full guides: <a href="/guides/release-date-platforms" className="text-amber-400 hover:underline">release date and platforms</a>,{' '}
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>,{' '}
          <a href="/guides/walkthrough-guide" className="text-amber-400 hover:underline">walkthrough</a>,{' '}
          <a href="/guides/boss-guide" className="text-amber-400 hover:underline">boss guide</a>,{' '}
          <a href="/guides/achievements-guide" className="text-amber-400 hover:underline">achievements guide</a>,{' '}
          <a href="/guides/gold-medals-time-attack" className="text-amber-400 hover:underline">gold medals and Time Attack</a>,{' '}
          <a href="/guides/worlds-episodes" className="text-amber-400 hover:underline">worlds and episodes</a> and{' '}
          <a href="/guides/multiplayer-coop" className="text-amber-400 hover:underline">multiplayer and co-op</a>.
        </p>
      </div>
    </div>
  );
}
