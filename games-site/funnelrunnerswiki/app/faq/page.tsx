import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Funnel Runners FAQ: Release, Price, Platforms and Co-op',
  description:
    'Funnel Runners FAQ: release date, price, platforms, PS5 and Xbox status, Steam Deck, multiplayer co-op, achievements, demo, mods and DLC answers.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Funnel Runners release?',
    answer:
      'Funnel Runners released into Steam Early Access on July 16, 2026, developed and published by Supernova Studios LLC. The Steam store page lists the release date as Jul 16, 2026, and the official Steam announcement "Funnel Runners is OUT NOW!" is dated the same day. Early Access is expected to last approximately one year, and no official 1.0 date has been announced.',
  },
  {
    question: 'How much does Funnel Runners cost? Is it free?',
    answer:
      'Funnel Runners costs $14.99 USD. On December 18, 2026 the Steam store showed a 40% special promotion lowering the price to $8.99, with the notice "Offer ends January 4." It is not free to play: the Steam appdetails API sets is_free to false. The Early Access FAQ says there will be no paid DLC during Early Access, all future content updates through 1.0 are included, and the base price will increase at 1.0.',
  },
  {
    question: 'What platforms is Funnel Runners on?',
    answer:
      'Funnel Runners is available on Windows PC through Steam. The Steam appdetails API lists windows as true and mac and linux as false, with Windows 10 x64 or Windows 11 x64 required. The official Supernova Studios game page links only to Steam. No macOS, Linux desktop, mobile or console version is listed as of December 18, 2026.',
  },
  {
    question: 'Is Funnel Runners on PS5 or Xbox? Is it on Game Pass?',
    answer:
      'No. No PS5, Xbox or Game Pass version appears in the Steam appdetails API, the official game site or the Steam News feed. The only platform listed is Windows via Steam, so the game is not on PlayStation 5, Xbox One, Xbox Series X or S, or Xbox Game Pass as of December 18, 2026. A future console port is unconfirmed.',
  },
  {
    question: 'What are the Funnel Runners system requirements?',
    answer:
      'Minimum requirements are Windows 10 x64 or Windows 11 x64, an Intel Core i5-10400F or AMD Ryzen 5 3600X, 16 GB RAM, an NVIDIA GeForce GTX 1070 8GB or AMD Radeon RX 580 8GB, a broadband internet connection and 10 GB available space. Recommended specs are an Intel Core i7-11700 or AMD Ryzen 7 5800X, 32 GB RAM, an NVIDIA GeForce RTX 3070 Ti, RTX 4070 or AMD Radeon RX 6800 XT, and 20 GB available space.',
  },
  {
    question: 'Is Funnel Runners multiplayer? How many players?',
    answer:
      'Yes. Funnel Runners supports online co-op for 1 to 8 players, meaning you and up to 7 friends. Steam categories include Single-player, Multi-player, Co-op and Online Co-op. There is no local co-op or split-screen category. Solo play is supported and can be played completely offline. The Steam API lists Windows only, so there is no crossplay with consoles.',
  },
  {
    question: 'Is Funnel Runners on Steam Deck?',
    answer:
      'Valve rates Funnel Runners as Unsupported on Steam Deck. The Steam Deck compatibility report returns resolved_category 1 with the test result UnsupportedGraphicsPerformance, which is a graphics performance issue rather than a controller issue. The SteamOS test category is 2 with GameStartupFunctional, but notes external controllers are not supported as the primary player. Steam also lists Windows as the only supported operating system.',
  },
  {
    question: 'How many achievements does Funnel Runners have?',
    answer:
      'Funnel Runners has 53 Steam Achievements, six of them hidden. The Steam achievements page and the global achievement percentages API both return 53 entries as of December 18, 2026. Patch #014 on October 26, 2026 added 15 new achievements with The Great Plains update. The achievements range from High Up at 91.0 percent to several achievements at 0.1 percent.',
  },
  {
    question: 'Does Funnel Runners have codes or cheats?',
    answer:
      'No official redeem codes or cheat codes are documented for Funnel Runners. It is a buy-to-play Early Access game, and the Steam page lists no code redemption feature. Third-party key sellers are resellers of Steam keys, not in-game codes.',
  },
  {
    question: 'Does Funnel Runners have a demo?',
    answer:
      'Steam does not list a Funnel Runners demo. The appdetails response has no demos field, and the store page shows no demo entry or download option. Whether a demo existed during development or is planned later is unconfirmed as of December 18, 2026.',
  },
  {
    question: 'Does Funnel Runners support mods or Steam Workshop?',
    answer:
      'No official mod support is documented. Steam categories for Funnel Runners list Steam Achievements, Steam Cloud, Stats and Family Sharing but not Steam Workshop, and official patch notes do not mention mods. The developers do collect feedback and bug reports through Steam discussions and the official Discord linked on the store page. Mod support is unconfirmed.',
  },
  {
    question: 'Is Funnel Runners a horror game? Is there a parents guide?',
    answer:
      'Funnel Runners is a first-person survival game with realistic storms and destruction. Steam user tags include Survival Horror and Psychological Horror, but the appdetails API lists required_age 0 and no content descriptors. The game has online voice chat with other players; Patch 0.34.19 added a profanity filter for lobby names after the developer apologized for profanity and slurs appearing in some instances. There is no official ESRB or PEGI rating shown on the Steam page.',
  },
  {
    question: 'How many maps and biomes are in Funnel Runners?',
    answer:
      'Two biomes are live as of December 18, 2026: American Suburbs, the launch biome, and The Great Plains, added in Patch #014 on October 26, 2026. Each has three procedural map variations. The Early Access roadmap plans 3 to 4 new biomes in total and names The High Sierras and The Desert as in the works, with no release dates announced.',
  },
  {
    question: 'Is Funnel Runners worth buying?',
    answer:
      'On December 18, 2026 Steam showed English Reviews as Very Positive, with 81% of 2,719 reviews positive, and Recent Reviews as Very Positive, with 92% of 320 reviews positive. The appdetails API reports 3,689 recommendations in total. The developer reported 100,000 copies sold on July 20, 2026 and 500K runners on November 16, 2026. The game is in Early Access and still has known performance issues on some setups.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, PS5 and Xbox status, Steam Deck, multiplayer, achievements, demo and mods — answered
        from official Funnel Runners sources checked December 18, 2026.
      </p>
      <FAQ items={FAQ_ITEMS} />
      <div className="mt-10 pt-6 border-t border-[#1d3038] text-xs text-gray-500 space-y-1">
        <p>
          Sources: Steam store page and appdetails API for appid 3712080, Steam News API (54 announcements), Steam
          achievements page and global achievement percentages API, Steam Deck compatibility report and the official
          Supernova Studios game page, all checked 2026-12-18.
        </p>
        <p>
          Full guides:{' '}
          <a href="/guides/release-date-platforms" className="text-amber-400 hover:underline">release date and platforms</a>,{' '}
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>,{' '}
          <a href="/guides/van-repair-guide" className="text-amber-400 hover:underline">van repair guide</a>,{' '}
          <a href="/guides/maps-and-biomes" className="text-amber-400 hover:underline">maps and biomes</a>,{' '}
          <a href="/guides/multiplayer-coop" className="text-amber-400 hover:underline">multiplayer and co-op</a>,{' '}
          <a href="/guides/achievements-guide" className="text-amber-400 hover:underline">achievements</a>,{' '}
          <a href="/guides/items-and-uniforms" className="text-amber-400 hover:underline">items and uniforms</a> and{' '}
          <a href="/guides/updates-patch-notes" className="text-amber-400 hover:underline">patch notes</a>.
        </p>
      </div>
    </div>
  );
}
