import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Spirit Crossing FAQ: Price, Platforms, and Multiplayer',
  description:
    "Spirit Crossing FAQ: release date, $29.99 price, PC, Switch, Switch 2 and iOS platforms, PS5 and Netflix status, multiplayer, Steam Deck, mods, and age limits.",
};

// Answers are limited to facts confirmed by the Steam store page, the official
// site, and Spry Fox patch notes fetched on 2026-11-28. Anything not confirmed
// is worded as "not announced" rather than guessed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Spirit Crossing release?',
    answer:
      'Spirit Crossing released on November 16, 2026. The date is listed on the Steam store page and confirmed by the official launch announcement. An exact hourly unlock time was not published by Spry Fox.',
  },
  {
    question: 'How much does Spirit Crossing cost?',
    answer:
      'The base game is $29.99 USD, with localized pricing in other regions. Steam China lists ¥68.00 and the Nintendo store page lists 29.99. The iOS price was not verified because the App Store page blocked our fetch.',
  },
  {
    question: 'What platforms is Spirit Crossing on?',
    answer:
      'The official site lists PC, Nintendo Switch, Nintendo Switch 2, and iOS. Storefront links point to Steam, the Epic Games Store, Nintendo, and the Apple App Store. The Steam version is Windows-only; macOS support is not confirmed.',
  },
  {
    question: 'Is Spirit Crossing on PS5 or Xbox?',
    answer:
      'No PS5 or Xbox version is listed on the official site or Steam as of November 28, 2026, and no announcement mentions one. That is a "not announced" status, not a permanent denial.',
  },
  {
    question: 'Is there a Spirit Crossing Netflix version?',
    answer:
      'Netflix is not listed as a current platform on the official site, Steam, Nintendo, or the official launch notes we reviewed. The current release is a $29.99 premium game on PC, Switch, Switch 2, and iOS. Treat Netflix claims as unconfirmed.',
  },
  {
    question: 'Is Spirit Crossing multiplayer, and can you play solo?',
    answer:
      'Yes to both. Steam lists Multi-player, MMO, Co-op, Online Co-op, and Cross-Platform Multiplayer. The game can be played solo, and you can opt out of meeting other players indefinitely. An internet connection is required either way.',
  },
  {
    question: 'Does Spirit Crossing require an internet connection?',
    answer:
      'Yes. The Steam store page states that an internet connection is required to play. There is no confirmed offline mode.',
  },
  {
    question: 'Is there a subscription or microtransactions?',
    answer:
      'There is an optional monthly Cozy Club membership, available as a recurring subscription or one-time purchase. The launch notes say 30 days are included with purchase and that no exclusive clothing or decor is locked behind membership. Steam also lists an In-App Purchases category.',
  },
  {
    question: 'Is Spirit Crossing on Steam Deck?',
    answer:
      'Steam lists Partial Controller Support, but no Steam Deck Verified or Playable badge was published in the store data we fetched. The PC requirements are modest, so the open question is controller and UI support rather than raw performance.',
  },
  {
    question: 'Does Spirit Crossing support mods?',
    answer:
      'There is no Steam Workshop listing and no official mod support statement in the sources we reviewed. Any third-party mod download should be treated as unconfirmed and potentially unsafe.',
  },
  {
    question: 'How old do you need to be to play Spirit Crossing?',
    answer:
      'The Steam store page states that players must be at least 13 years old. The game encourages chatting and making friends, so parental judgment still matters.',
  },
  {
    question: 'Is Spirit Crossing pay-to-win?',
    answer:
      'No pay-to-win system is described in the official sources. The launch notes say Cozy Club does not lock exclusive clothing or decor, and the store description says Spry Fox is intentionally avoiding microtransactions. The membership mainly adds convenience and cosmetic options.',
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
