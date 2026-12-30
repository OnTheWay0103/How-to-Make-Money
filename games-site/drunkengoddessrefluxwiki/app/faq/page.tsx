import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Drunken Goddess Reflux FAQ — Release Date and Price',
  description:
    'Drunken Goddess Reflux FAQ: December 8, 2026 release date, $4.99 price, Windows and Steam Deck, no demo, 11 endings, 35 achievements and 15 languages, answered.',
};

// Verified Q&As — answers use only the official sources checked 2026-12-30
// (Steam appdetails, Steam store HTML, Steam News API, Alliance Arts site,
// Steam Deck compatibility report, Steam achievement list, Steam global achievement API).
// Community-only claims are worded as such. Long-form answers live in
// content/guides/drunkengoddessreflux-release-date-price-and-platforms-faq.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Drunken Goddess Reflux release?',
    answer:
      'Drunken Goddess Reflux launched on Steam on December 8, 2026. Steam appdetails gives the release date as "Dec 8, 2026", and the official announcement of December 3, 2026 gave the time as "December 8 at 9:30 PM (Japan time)".',
  },
  {
    question: 'How much does Drunken Goddess Reflux cost?',
    answer:
      'It costs $4.99 USD on Steam (appdetails initial 499 / final 499 with discount 0 on December 30, 2026). The soundtrack DLC and the digital artbook DLC are $7.99 each, and the SPECIAL_DARLING_EDITION bundle was offered at 20% off at launch.',
  },
  {
    question: 'Is Drunken Goddess Reflux on PS5, Switch or mobile?',
    answer:
      'No. Steam lists it as Windows only (macOS and Linux are false) and the game is single-player. No PS5, Xbox, Switch, Mac, Linux or Android version has been announced as of December 30, 2026.',
  },
  {
    question: 'Is Drunken Goddess Reflux Steam Deck Verified?',
    answer:
      'Yes — Steam\'s Deck compatibility report (resolved_category 3) shows Steam Deck Verified on December 30, 2026, with a note that external controllers are not supported as the primary player on Deck. The game has full controller support.',
  },
  {
    question: 'Is there a Drunken Goddess Reflux demo?',
    answer:
      'No public demo exists. On October 16, 2026 the developer cancelled the demo planned for October 19, citing difficulty managing streaming restrictions and fear that AI tools could quickly replicate the demo, and ran a closed Discord playtest instead.',
  },
  {
    question: 'Is Drunken Goddess Reflux multiplayer?',
    answer:
      'No. It is a single-player game: one player against the demon Femme Soule in the Hell bar Pandemonium. Steam lists Single-player, Family Sharing and Steam Cloud, and there is no online, co-op or PvP mode.',
  },
  {
    question: 'How many endings does Drunken Goddess Reflux have?',
    answer:
      'Eleven, according to community-compiled guides: ten are named by Steam hidden achievements (PERDITION, LUSSURIA, RIVEDER LE STELLE, I\'m In, DARLING DIED, SELF-POLLUTION, PANDORA\'S BOX, BEHOLD HELL IS WITHIN YOU, GODDESS REGAINED, PARADISE LOST), and the eleventh, A Toast to Hell, is tied to the post-game 99 Showdowns in Hell mode.',
  },
  {
    question: 'How many achievements does Drunken Goddess Reflux have?',
    answer:
      '35 Steam achievements: 10 visible and 25 hidden. Global unlock rates range from Pukey at 97.7% to SELF-POLLUTION at 2.5%, taken from Steam\'s global achievement data on December 30, 2026.',
  },
  {
    question: 'What languages does Drunken Goddess Reflux support?',
    answer:
      '15 languages for interface and subtitles: English, Japanese, Simplified Chinese, Traditional Chinese, French, Italian, German, Spanish (Spain), Spanish (Latin America), Thai, Turkish, Portuguese (Brazil), Polish, Russian and Korean. Full voice acting is available in Japanese only (Nanahira).',
  },
  {
    question: 'What are the system requirements?',
    answer:
      'Steam\'s minimum is Windows 10/11 64-bit, a Core i5-9400, 8 GB RAM, a GeForce GTX 1050 Ti 4GB and 2 GB of storage. The recommended section lists only the operating system. There is no macOS or Linux build.',
  },
  {
    question: 'Does Drunken Goddess Reflux have codes or a Steam Workshop?',
    answer:
      'No codes and no Steam Workshop. It is a paid single-player game with no redemption codes, and the official Fan Content & Streaming Guidelines list game modification among prohibited uses. The Steam page has no Workshop tab.',
  },
  {
    question: 'How many copies did Drunken Goddess Reflux sell?',
    answer:
      'WHO YOU announced 3 million copies sold on December 21, 2026, after announcing 2 million on December 12, 2026, in official Steam News posts. Steam showed Overwhelmingly Positive reviews (95% of 17,139 English reviews) on December 30, 2026.',
  },
  {
    question: 'What is the age rating of Drunken Goddess Reflux?',
    answer:
      'Steam shows no ESRB, PEGI or CERO rating. Its content descriptor says: "This game depicts characters drinking large amounts of alcohol from Hell, becoming heavily intoxicated, and vomiting." Regional ratings on the store page are Brazil (dejus) 12 and Germany 16.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, endings and achievements — answered from official Steam and Alliance Arts sources checked December 30, 2026.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
