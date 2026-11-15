import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'CPM 2 FAQ: Release Date, Price and Crossplay',
  description:
    'CPM 2 FAQ — release date, free-to-play price, PC and mobile platforms, crossplay and cross-save, manual transmission, mods, codes and system requirements.',
};

// Answers below are drawn from the Steam store page, the Google Play listing and
// the Steam announcements of 2026-10-15 / 10-16 / 11-10. Numbers that only the
// community has measured are worded as community figures, never as official.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Is CPM 2 free?',
    answer:
      'Yes. CPM 2 is free to play on Steam and on mobile, with in-app purchases for coins and cosmetics. There is no paid base game, expansion pass or subscription. Cars, parts and modes are earned by playing.',
  },
  {
    question: 'When did CPM 2 release?',
    answer:
      'The PC early access build launched on 8 October 2026. The mobile version has been available since 2024. No 1.0 date or roadmap has been published for the PC build.',
  },
  {
    question: 'What platforms is CPM 2 on?',
    answer:
      'Windows PC via Steam, plus Android and iOS. There is no announced PlayStation, Xbox or Switch version, and no official listing for those platforms was found.',
  },
  {
    question: 'Does CPM 2 have crossplay?',
    answer:
      'Yes. Since 10 November 2026 the PC and mobile versions share servers, so PC and mobile players race and trade together. Crossplay needs both devices on a compatible build, so update before troubleshooting a refused login.',
  },
  {
    question: 'Does CPM 2 have cross-save?',
    answer:
      'Yes, with one manual step. Use the same account on both devices, and press the manual save button on your phone before exiting, or the data may not sync to PC. The game also recommends exiting through Settings > Exit Game rather than closing the window.',
  },
  {
    question: 'Does CPM 2 have manual transmission?',
    answer:
      'Yes. A manual transmission with clutch is listed on the official store listings, and a car can be switched between manual and automatic in the car settings. Keyboard players may prefer to enable mouse steering first.',
  },
  {
    question: 'Does CPM 2 have codes or mods?',
    answer:
      'Neither. There is no code redemption system and no working global promo codes, and Steam Workshop is not supported. Modified mobile clients and PC trainers circulate unofficially and put the account at risk.',
  },
  {
    question: 'What are the CPM 2 system requirements?',
    answer:
      'Minimum: Windows 10 64-bit, Intel Core i3-10100 or Ryzen 3 3100, 8 GB RAM, Iris Xe or Vega 8 graphics (or GT 1030 / RX 550), DirectX 11, broadband internet and 7 GB of storage. Recommended: i5-13400F or Ryzen 5 7500F, 16 GB RAM, GTX 1650 or RTX 3050.',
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
