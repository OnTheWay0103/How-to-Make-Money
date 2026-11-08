import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Saloon Simulator FAQ — Release Date, Price and Platforms',
  description:
    'Saloon Simulator FAQ — 1.0 release date, price and launch discount, platforms, single-player support, Steam Deck status, the free prologue and achievements.',
};

// Sources: Steam store page and appdetails for appid 1876930, accessed 2026-11-09;
// Prologue appdetails for appid 2419710, accessed 2026-11-09.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Saloon Simulator release?',
    answer:
      'Saloon Simulator left Early Access with its 1.0 release on November 6, 2026. The launch announcement on Steam describes the full release as adding the remaining story and fixing a large number of issues, and the developer thanked Early Access players in the same post.',
  },
  {
    question: 'How much does Saloon Simulator cost?',
    answer:
      'The US Steam price was $18.99 as of November 9, 2026, with a 40% launch discount bringing it to $11.39. The store page listed the discount as ending on November 20, 2026. Prices in other currencies are set regionally by Steam.',
  },
  {
    question: 'What platforms is Saloon Simulator on?',
    answer:
      'Windows PC only, through Steam. The store page lists Windows support and marks Mac and Linux as unsupported, so there is no native macOS or Linux build. A PlayStation, Xbox or Switch version has not been announced by the developer.',
  },
  {
    question: 'Does Saloon Simulator have multiplayer or co-op?',
    answer:
      'No. The Steam store page lists single-player as the only category for the game, with no online co-op, online PvP or local multiplayer mode. Saloon Simulator is a solo management game.',
  },
  {
    question: 'Is Saloon Simulator Steam Deck compatible?',
    answer:
      'Steam Deck compatibility is not confirmed. The store page lists full controller support and Steam Cloud, which are the technical prerequisites, but Valve has not published a Deck Verified or Playable rating for the game, so performance and text readability on the handheld remain unverified.',
  },
  {
    question: 'Is there a free demo or prologue?',
    answer:
      'Yes. Saloon Simulator: Prologue is a free, separate Steam application (appid 2419710) released on June 5, 2024, made by the same developer and publisher. Because it is a separate app, its content and balance are not necessarily the same as the 1.0 release.',
  },
  {
    question: 'Is Saloon Simulator still in Early Access?',
    answer:
      'No. The 1.0 release on November 6, 2026 ended Early Access. The developer has continued to patch the game since: the first post-launch hotfix arrived on November 8, 2026 and addressed confusion about how chapter progression works.',
  },
  {
    question: 'Are there Saloon Simulator codes?',
    answer:
      'No. Saloon Simulator is a buy-to-play single-player game with no redeemable codes. Pages that advertise working Saloon Simulator codes are not offering a real in-game code, and the store listing contains no key redemption feature for the game itself.',
  },
  {
    question: 'How many achievements does Saloon Simulator have?',
    answer:
      'The Steam store page lists achievements as a supported feature, and the game ships with 39 of them as shown on the store page on November 9, 2026. We do not publish achievement names or completion routes until we can verify them from an official source.',
  },
  {
    question: 'What languages does Saloon Simulator support?',
    answer:
      'The Steam store page lists 12 supported languages, including Simplified Chinese, with an interface and subtitles. Because the game uses voice casting, check the store page language table for which languages include full audio before buying.',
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
