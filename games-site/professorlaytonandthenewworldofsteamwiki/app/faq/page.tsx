import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ — Release Date, Price, Platforms and Puzzle Rules',
  description:
    'Professor Layton and the New World of Steam FAQ: December 2026 release, $64.99 price, PS5/Switch/Switch 2/Steam, physical versions, Daily Puzzles, save data and no codes.',
};

// Verified Q&As — answers use only the official sources checked 2026-12-31
// (Steam appdetails + store HTML, Steam News API, official site layton.jp/jouki en-us + ja).
// Community-only claims are worded as such. Long-form answers live in
// content/guides/layton-new-world-of-steam-*.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Professor Layton and the New World of Steam release?',
    answer:
      'It launched worldwide simultaneously on December 10, 2026 (JST) — December 9, 2026 in North American Steam time — on Nintendo Switch 2, Nintendo Switch, PlayStation 5 and Steam. The official site lists the release date as December 10, 2026 (JST); the Steam appdetails lists "9 Dec, 2026".',
  },
  {
    question: 'How much does Professor Layton and the New World of Steam cost?',
    answer:
      'The official list price is USD 64.99 (UK GBP 53.98; Japan 7,920 yen tax included). On Steam in China the price is ¥268.00. The Steam store page showed no discount on December 31, 2026.',
  },
  {
    question: 'What platforms is it on? Is it on PS4 or Xbox?',
    answer:
      'Nintendo Switch 2, Nintendo Switch, PlayStation 5 and Steam (Windows only — mac and linux are false in the Steam appdetails). The official platform list is "Nintendo Switch 2 / Nintendo Switch / PlayStation 5 / Steam"; no PS4 or Xbox version is listed.',
  },
  {
    question: 'Is the Switch version upgradable to the Switch 2 version?',
    answer:
      'No. The official FAQ says: "The Nintendo Switch version cannot be upgraded to the Nintendo Switch 2 version. To play the Nintendo Switch 2 version, you will need to purchase it separately." The two have the same story and puzzles; the Switch 2 version adds Joy-Con 2 mouse controls and can render at higher quality.',
  },
  {
    question: 'Is there a physical version?',
    answer:
      'Physical versions are only available in Japan, for Nintendo Switch and Nintendo Switch 2 (official FAQ). Everywhere else the game is digital-only. The Switch 2 physical version is a game-key card that needs an internet download before first play. No PS5 physical release is listed.',
  },
  {
    question: 'Is there multiplayer or co-op?',
    answer:
      'No online multiplayer. The Steam listing is Single-player only. The Steam description\'s "Solve Puzzles Together" invites gathering around a big screen with family and friends to work out puzzles on one screen — local, not online co-op.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'No demo is listed: the Steam appdetails has no demo entry and the official product page lists only the digital version and the pre-order bonus. The official site does host a Tokyo Game Show 2026 trial-play video, but that is a video, not a download.',
  },
  {
    question: 'Does it have redeem codes?',
    answer:
      'No. Professor Layton and the New World of Steam is a paid single-player game with no code or redeeming system in any official source — no codes entry on the Steam page and no code posts in the Steam news feed. The only code is the printed serial code used for the Japanese physical pre-order soundtrack bonus, which has expired.',
  },
  {
    question: 'How many puzzles are there and who made them?',
    answer:
      'The official store page says the game "features the Most Puzzles in the Series, Designed by QuizKnock" — QuizKnock, the intellectual entertainment group led by quiz champion Takushi Izawa. No total puzzle count is published; the game also adds a new Daily Puzzle every day for over a year after launch.',
  },
  {
    question: 'What is the Daily Puzzle and how do I play it?',
    answer:
      'Daily Puzzle adds a new puzzle every day for over a year. Open Secret Content from the title screen, load a save file, select Daily Puzzle, then Download Puzzles while online. You can play before finishing the story; missed puzzles can be downloaded later; no paid subscription is required (Switch players must link a Nintendo Account).',
  },
  {
    question: 'What languages does the game support?',
    answer:
      'Steam lists English, French, Italian, German, Spanish (Spain), Simplified Chinese, Traditional Chinese, Japanese and Korean, with full audio for all except Traditional Chinese. The official site lists English (US and UK), Japanese, Traditional and Simplified Chinese, French, Italian, German, Spanish and Korean.',
  },
  {
    question: 'Is it playable on Steam Deck?',
    answer:
      'Yes. The official FAQ says "Yes, the game is playable on Steam Deck", and the Steam store page shows Steam Deck compatibility as Playable. The Steam description also notes Steam Deck supports touchscreen controls.',
  },
  {
    question: 'How long is the game?',
    answer:
      'No official playtime figure is published. Media review summaries via web search cite roughly 11 hours for the main story and 15–20 hours total, but full review text was not verified on this site — treat as [Unconfirmed]. The Daily Puzzles continue for over a year after launch.',
  },
  {
    question: 'What do reviews say?',
    answer:
      'On December 31, 2026 Steam showed Mostly Positive: 71% of the 672 user reviews positive. Media headlines found via web search range from praise (Nintendo Life: "a solid return"; Radio Times: "a whimsical return") to criticism of puzzle wording and story logic. LEVEL5 officially announced that the game sold more than 500,000 copies worldwide on its first day.',
  },
  {
    question: 'What is the latest update?',
    answer:
      'v1.0.3 (announced December 29, 2026; PS5/Steam December 30, 2026; Switch later date) added tutorial example pages to puzzles, improved mouse controls and fixed a Quick Save display bug. v1.0.2 (December 17 PS5/Steam; December 21 Switch) added an Esc quit window and fixed an HDR issue. v1.0.1a (December 10, Steam) fixed Daily Puzzle download and cross-save problems.',
  },
  {
    question: 'Can I play puzzle answers or walkthroughs here?',
    answer:
      'No — and LEVEL5\'s official guidelines prohibit posting puzzle hints or solutions on any site, even for the early chapters. This site explains the systems, settings and facts instead, and points you to the in-game hint button and hint coins.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, physical editions, Daily Puzzles, save data and updates — answered from official sources
        checked on December 31, 2026.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
