import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Quadrillion Carrots FAQ — release date, price, PS5 and Steam Deck, multiplayer, multiplayer mod, game length, engine, mobile and the safe code explained.",
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Quadrillion Carrots release?',
    answer:
      'Quadrillion Carrots released on December 3, 2026 on Steam (Windows and Linux) and PS5. The Steam store page lists the date as Dec 3, 2026, and the developer announcement from October 28, 2026 says the game launches "on December 3 on Steam and PS5".',
  },
  {
    question: 'How much does Quadrillion Carrots cost?',
    answer:
      'The Steam price is $5.99 USD (checked December 25, 2026, no discount). It is a one-time purchase with no microtransactions and no redeem codes. The PS5 version is listed at $6.99 by community trackers; check the PlayStation Store for the current price.',
  },
  {
    question: 'Does Quadrillion Carrots have multiplayer or co-op?',
    answer:
      'No. Quadrillion Carrots is single-player only. The Steam categories list Single-player and nothing else (no co-op, online multiplayer or split screen), and the PS5 page lists 1 player. There is also no official multiplayer mod or Steam Workshop support.',
  },
  {
    question: 'Is Quadrillion Carrots on PS5, Xbox or Nintendo Switch?',
    answer:
      'Yes on PS5: the developer launch announcement names Steam and PS5 on December 3, 2026. No Xbox or Nintendo Switch version has been announced in the Steam store page or any Steam News post.',
  },
  {
    question: 'Is Quadrillion Carrots Steam Deck verified?',
    answer:
      'Yes. The developer announced on November 30, 2026 that the game is Steam Deck and Steam Machine Verified, playable from the December 3 launch. Steam lists partial controller support with a default controller layout.',
  },
  {
    question: 'Who made Quadrillion Carrots?',
    answer:
      'Quadrillion Carrots was developed by TryMyGames and published by Own It Interactive, according to the Steam store page (appid 5152560).',
  },
  {
    question: 'How long is Quadrillion Carrots?',
    answer:
      'No official playtime has been published. Community walkthroughs describe the main route to the ending as a few hours; the 32 achievements, all 14 upgrade groups and New Game+ take much longer.',
  },
  {
    question: 'Does Quadrillion Carrots have redeem codes?',
    answer:
      'No. There are no redeem codes or promo codes in Quadrillion Carrots. The "safe code" players search for is an in-game four-symbol puzzle on the Barn safe that is rolled per save file: read the symbol on the blue selling pipe in four zones, use its Field number as the dial slot, and the safe gives the Air Strike tool.',
  },
  {
    question: 'How many achievements does Quadrillion Carrots have?',
    answer:
      'There are 32 Steam achievements, none hidden. They run from "It Ain\'t Much But It\'s Honest Work" (collect your first carrot, 99.0% of players) to "Gotta Carrot Them All!" (complete the carrot collection, 29.2%), per Steam global stats on December 25, 2026. The PS5 trophy list is not published separately.',
  },
  {
    question: 'What engine does Quadrillion Carrots use?',
    answer:
      'The Steam store page does not state an engine. Community datamining of the demo and game files describes Unity binaries, so Unity is the likely engine but has not been confirmed by the developer.',
  },
  {
    question: 'Is Quadrillion Carrots on mobile or Android?',
    answer:
      'No. There is no official Android or iOS version. Quadrillion Carrots is available on Steam (Windows and Linux) and PS5.',
  },
  {
    question: 'How big is the download and what are the system requirements?',
    answer:
      'The game needs 5 GB of storage. The minimum PC requirements on Steam are Windows 10 64-bit, AMD R5 1600 or equivalent, 8 GB RAM and a NVIDIA GeForce GTX 1050 or equivalent; recommended is an R5 3600X and RTX 2060 with 16 GB RAM.',
  },
  {
    question: 'What is the latest update for Quadrillion Carrots?',
    answer:
      'The latest update is from December 18, 2026: it added AMD FSR upscaling, hold/toggle sprint, knocked-out robot warnings and robot collection fixes. The December 12, 2026 free expansion added the Forgotten Island, a new opening cutscene and an alternate ending; the December 4 Day One Patch added the Unstuck button and the target-destruction reward.',
  },
  {
    question: 'Does Quadrillion Carrots have a demo?',
    answer:
      'Yes. A free Steam demo released on October 16, 2026 and covers the opening zones only (the Barn, Skylight Field and Terraced Hills).',
  },
  {
    question: 'Is Quadrillion Carrots Wiki an official site?',
    answer:
      'No. Quadrillion Carrots Wiki is an unofficial fan site and is not affiliated with TryMyGames or Own It Interactive. Every guide lists its sources and the date it was checked.',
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
