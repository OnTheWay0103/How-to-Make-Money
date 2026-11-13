import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Paralives FAQ: Price, Platforms, Mods and Early Access',
  description:
    'Paralives FAQ: the $39.99 price, PC and Mac platforms, Early Access status, Steam Workshop mods, offline play, languages and the no-paid-DLC pledge.',
};

// Answers below are taken from the official Steam store page and the
// paralives.com FAQ, both checked 2026-11-14 against game version 0.1.9b.
// Anything the developers have not published is marked "not published"
// rather than guessed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'How much does Paralives cost?',
    answer:
      'Paralives costs $39.99 USD in Early Access. The official FAQ says the game is sold at a discount throughout Early Access and that the price will increase gradually as more content is added. The developers have also pledged that there will never be paid DLC — only free updates. Regional prices are set by Steam and are not published by the developer.',
  },
  {
    question: 'What platforms is Paralives available on?',
    answer:
      'Paralives is available on Windows and Mac through Steam. The Windows minimum is Windows 10 with 12 GB of RAM; the Mac version requires Apple silicon (M2 minimum) and macOS Big Sur 11 or newer. There is no Linux build. The official FAQ says there are no plans for console versions at the moment, though the team is considering it for the future, and there will not be a phone or tablet version.',
  },
  {
    question: 'Is Paralives out yet, or is it still in Early Access?',
    answer:
      'Paralives is out in Early Access. It launched on 25 May 2026 and is currently on patch 0.1.9b, released 16 October 2026. Early Access means the game is playable but unfinished: careers, relationships, building, character creation and Steam Workshop mods are in, while weather, seasons, pets, cars, pools, gardening and town-editing tools are listed as features still to be added.',
  },
  {
    question: 'Does Paralives support mods and custom content?',
    answer:
      'Yes. The official FAQ says players can share creations, custom content and mods through the Steam Workshop, and the store page lists an in-game modding interface. The Workshop had 29 items on 14 November 2026. Script mods are not planned at the moment, so supported mods are asset and data mods rather than code mods. Mods can stop working after a game update, which the developers describe as expected during Early Access.',
  },
  {
    question: 'Does Paralives require an internet connection?',
    answer:
      'No. The official FAQ describes Paralives as a single-player game that does not require an internet connection to play. An internet connection is needed to buy the game, download it, and use Steam Workshop content, but the base game is playable offline once installed.',
  },
  {
    question: 'Does Paralives have multiplayer or co-op?',
    answer:
      'No. Paralives is single-player. The official FAQ does not list a multiplayer mode, and no multiplayer feature appears in the Early Access roadmap. A community-made multiplayer mod would fall outside the officially supported model, especially because script mods are not planned.',
  },
  {
    question: 'Which languages does Paralives support?',
    answer:
      'The Steam store page lists English, French, Italian, German, Polish, Portuguese (Brazil), Spanish (Latin America) and Simplified Chinese. The official FAQ lists the same set and says more languages could be added in the future.',
  },
  {
    question: 'Is there a Paralives demo?',
    answer:
      'Not published. Steam app data for Paralives (app ID 1118520) lists the full game and no separate demo, and no demo announcement appears in the official Steam news feed reviewed on 14 November 2026. If a third-party site offers a "Paralives demo" download, verify it against the official Steam page before running it.',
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

      <section className="mt-12 pt-6 border-t border-[#1d3038]">
        <h2 className="text-lg font-semibold text-white mb-3">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-2">
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/app/1118520/Paralives/">
              Steam store page — Paralives
            </a>{' '}
            (price, platforms, system requirements, languages, Workshop, Steam Cloud), accessed 2026-11-14.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://www.paralives.com/faq">
              Paralives official FAQ
            </a>{' '}
            (price policy, platforms, console and mobile status, mod support, offline play, DLC pledge), accessed 2026-11-14.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/news/app/1118520">
              Steam news — Paralives
            </a>{' '}
            (patch 0.1.9b and Early Access status), accessed 2026-11-14.
          </li>
          <li>
            <a className="text-amber-400 hover:underline" href="https://steamcommunity.com/app/1118520/workshop/">
              Steam Workshop — Paralives
            </a>{' '}
            (29 items on 2026-11-14).
          </li>
        </ul>
      </section>
    </div>
  );
}
