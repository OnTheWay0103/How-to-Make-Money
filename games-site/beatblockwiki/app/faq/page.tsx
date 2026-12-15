import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Beatblock FAQ: Release Date, Price, Platforms and Modes',
  description:
    'Beatblock FAQ answering release date, price, platforms, system requirements, multiplayer, songs, achievements, level editor, demo, Steam Deck and DLC.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Beatblock release?',
    answer:
      'Beatblock launched its full version 2.0 on Steam on December 15, 2026, according to the Steam store page and the official Steam announcement. The game had been in Early Access before that; the exact Early Access start date is not listed in the Steam News feed returned on December 16, 2026, though a September 27, 2026 anniversary update celebrated one year of Early Access.',
  },
  {
    question: 'How much does Beatblock cost? Is it free?',
    answer:
      'Beatblock costs $14.99 USD (¥58.00 CNY) on Steam. On December 16, 2026 it was discounted 25% to $11.24 USD (¥43.50 CNY). It is a buy-to-play game, not free-to-play. A free Beatblock Demo is offered on the official BubbleTabby itch.io page, and it is an older desktop vertical slice.',
  },
  {
    question: 'What platforms is Beatblock on?',
    answer:
      'Beatblock is available on Windows, macOS and Linux through Steam. Steam lists Windows 10+, macOS 10.11+ and Ubuntu 20.04+ as minimum operating systems. There is no official console, iOS or Android version in the Steam API or on the developer website, which links only to Steam and itch.io.',
  },
  {
    question: 'What are the Beatblock system requirements?',
    answer:
      'Minimum requirements on all three platforms are 4 GB RAM, OpenGL 3.3+ graphics and 1 GB available space, plus a 64-bit processor. Windows 10+ and Ubuntu 20.04+ list an Intel Core i3 / AMD equivalent; macOS 10.11+ lists Intel or Apple Silicon. Steam notes that the current requirements are tentative and may change.',
  },
  {
    question: 'Does Beatblock have multiplayer or co-op?',
    answer:
      'No. Steam lists Beatblock as Single-player only, with no Multi-player, Co-op, Shared/Split Screen or Remote Play Together categories. Community events such as GET PRANKED are asynchronous score submissions on a target song, not live multiplayer, and Steam Workshop shares custom levels and costumes rather than enabling simultaneous play.',
  },
  {
    question: 'How many songs and levels does Beatblock have?',
    answer:
      'Steam describes Beatblock as having 40+ songs in the Atom Map and says the song count has already nearly doubled through free updates. The 2.0 full release added 7 new levels plus four post-game songs. Steam does not publish an exact total level count, so a precise number is unconfirmed.',
  },
  {
    question: 'How many achievements does Beatblock have?',
    answer:
      'Beatblock has 41 Steam Achievements as of December 16, 2026. The official 2.0 announcement says eight new achievements were added in the full release, bringing the total to 41. Many ask for an S rank on a named song or an entire atom; 18 achievements are marked hidden on the Steam achievements page.',
  },
  {
    question: 'Does Beatblock have codes or cheats?',
    answer:
      'No official redeem codes or cheat codes are documented for Beatblock. It is a buy-to-play rhythm game, and the Steam store data and achievement list contain no code redemption feature. The single search term combining codes and Beatblock appears to reference a music remix rather than an in-game code.',
  },
  {
    question: 'Is Beatblock Steam Deck verified?',
    answer:
      'Valve\'s compatibility report for Beatblock returns category 2, which is Playable, and warns that interface text is not legible. The report says the default controller configuration is fully functional, glyphs match the Deck device and the default configuration is performant, but external controllers are not supported as the primary player on Deck.',
  },
  {
    question: 'Does Beatblock have a level editor and Steam Workshop?',
    answer:
      'Yes. Steam lists both Includes level editor and Steam Workshop for Beatblock. The official store description says the built-in editor is the same tool the development team uses for the main game. The official Workshop page says you can share and download user-made levels and costumes, subject to the Workshop UGC Standards.',
  },
  {
    question: 'Is there a Beatblock demo?',
    answer:
      'Yes. The official BubbleTabby itch.io page is titled "Beatblock Demo" and offers Windows, macOS and Linux downloads. It describes the build as an Early Access vertical slice with 27 songs at the time and warns that the difficulty gap between levels is significant. Whether a separate Steam demo is still downloadable is unconfirmed as of December 16, 2026.',
  },
  {
    question: 'Is Beatblock available on mobile or browser?',
    answer:
      'No official mobile or browser version was found. The developer website lists only Get on Steam and Get on itch.io, and Steam lists only Windows, macOS and Linux. Searches for beatblock mobile, APK, browser, unblocked or online likely refer to a different web game or a Roblox experience with a similar name.',
  },
  {
    question: 'Does Beatblock have DLC or updates?',
    answer:
      'The Steam store page lists no DLC or soundtrack item as of December 16, 2026. The game received frequent Early Access updates documented in official Steam News posts, including versions 1.4.0 through 1.9.2, and the December 15, 2026 full release 2.0. The developers say updates will be less frequent after Early Access.',
  },
  {
    question: 'Is Beatblock worth buying?',
    answer:
      'On December 16, 2026 the Steam store page showed Overwhelmingly Positive reviews: 1,489 user reviews with 97% positive, including 111 recent reviews at 97% positive. The game offers 40+ songs, a level editor, Steam Workshop, 41 achievements and 2.0 content updates. Official playtime estimates are not published.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer, songs, achievements, level editor and demo — answered from official
        Beatblock sources checked December 16, 2026.
      </p>
      <FAQ items={FAQ_ITEMS} />
      <div className="mt-10 pt-6 border-t border-[#1d3038] text-xs text-gray-500 space-y-1">
        <p>
          Sources: Steam store page and appdetails API for appid 3045200, Steam achievement page and global achievement
          percentages API, Steam News API, Steam Deck compatibility report, official Workshop page, bubbletabby.com and
          bubbletabby.itch.io/beatblock, all checked 2026-12-16.
        </p>
        <p>
          Full guides:{' '}
          <a href="/guides/release-date-platforms" className="text-amber-400 hover:underline">release date and platforms</a>,{' '}
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>,{' '}
          <a href="/guides/atoms-songs-marathon" className="text-amber-400 hover:underline">songs and atoms</a>,{' '}
          <a href="/guides/achievements-guide" className="text-amber-400 hover:underline">achievements</a>,{' '}
          <a href="/guides/level-editor-guide" className="text-amber-400 hover:underline">level editor</a>,{' '}
          <a href="/guides/workshop-custom-levels" className="text-amber-400 hover:underline">Workshop and custom levels</a>,{' '}
          <a href="/guides/multiplayer-coop" className="text-amber-400 hover:underline">multiplayer and co-op</a> and{' '}
          <a href="/guides/demo-free-versions" className="text-amber-400 hover:underline">demo and free versions</a>.
        </p>
      </div>
    </div>
  );
}
