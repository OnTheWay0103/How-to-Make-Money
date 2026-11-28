import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ: Price, Platforms and Co-op',
  description:
    "Main Sequence FAQ: release date, price, platforms, demo, online co-op, PC requirements, controller and Steam Deck support, languages and mods.",
};

// Answers verified on 2026-11-29 against the Steam store page (app 2487190),
// the official launch-price announcement (2026-11-05) and the Next Fest demo
// update (2026-10-19). Anything the game does not publish is answered as
// unconfirmed rather than guessed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Main Sequence release?',
    answer:
      'Main Sequence launched in Early Access on 12 November 2026 for Windows PC. It is developed by Tumbling Dumpling Studio and published by Mythwright.',
  },
  {
    question: 'How much does Main Sequence cost?',
    answer:
      'The launch price was 24.99 USD / 24.99 EUR / 21.99 GBP with a 20% discount for the first two weeks. The Steam CNY listing showed ¥87.00 on 29 November 2026, after that discount window had ended.',
  },
  {
    question: 'What platforms is Main Sequence on?',
    answer:
      'Steam lists Windows PC only. There is no Mac or Linux build on the store page, and no console version is listed.',
  },
  {
    question: 'Is there a Main Sequence demo?',
    answer:
      'Yes. A free demo is available as a separate Steam app (appid 3640620), so you can try the factory building and automation before buying the full game.',
  },
  {
    question: 'Does Main Sequence have multiplayer or co-op?',
    answer:
      'Yes. The store page lists multi-player, co-op and online co-op, and in co-op each player is the captain of their own ship. No local co-op or split-screen mode is listed.',
  },
  {
    question: 'Can you play co-op in the demo?',
    answer:
      'Yes. Co-op multiplayer was added to the demo in the 19 October 2026 Steam Next Fest update, alongside the new world generation and Electromagnetic Science.',
  },
  {
    question: 'Is Main Sequence coming to PS5 or Xbox?',
    answer:
      'No console version is listed. The official store page lists Windows PC only, so there is no announced PS5 or Xbox release to date.',
  },
  {
    question: 'What are the Main Sequence system requirements?',
    answer:
      'Minimum: Windows 10 64-bit, Intel Core i5-8400 or equivalent, 8 GB RAM, Nvidia GTX 1050 or AMD RX 460, DirectX 12 and 5 GB storage. Recommended: Core i7-11700K or equivalent, 16 GB RAM and an RTX 3060 Ti.',
  },
  {
    question: 'Does Main Sequence support controllers?',
    answer:
      'Steam does not list controller support, so gamepad play is unconfirmed. Keyboard and mouse is the officially advertised input path until the store page says otherwise.',
  },
  {
    question: 'Does Main Sequence run on Steam Deck?',
    answer:
      'No Steam Deck compatibility rating was published for the game as of 29 November 2026. Whether it runs acceptably through Proton is unconfirmed.',
  },
  {
    question: 'What languages does Main Sequence support?',
    answer:
      'The store page lists 10 languages: English, French, German, Spanish (Spain), Japanese, Korean, Polish, Portuguese (Brazil), Russian and Simplified Chinese.',
  },
  {
    question: 'Does Main Sequence support mods?',
    answer:
      'No Steam Workshop support or official mod API is listed in the store page or the official announcements we reviewed. Treat mod support as unconfirmed and back up saves before trying unofficial tools.',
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

      <div className="mt-10 bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h2 className="text-white font-semibold mb-2">Sources</h2>
        <ul className="text-sm text-gray-400 space-y-1 list-disc pl-5">
          <li>
            <a
              className="text-amber-400 hover:underline"
              href="https://store.steampowered.com/app/2487190/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Steam store page (app 2487190)
            </a>
            , fetched 2026-11-29: platform, price display, categories, languages, system requirements and review summary.
          </li>
          <li>
            <a
              className="text-amber-400 hover:underline"
              href="https://store.steampowered.com/news/app/2487190"
              rel="noopener noreferrer"
              target="_blank"
            >
              Steam official announcements
            </a>
            : Launch Price Announcement (2026-11-05) and Next Fest Demo Update (2026-10-19).
          </li>
        </ul>
        <p className="text-xs text-gray-600 mt-3">
          Unofficial fan site. If a detail changes in a patch, the official Steam page takes precedence.
        </p>
      </div>
    </div>
  );
}
