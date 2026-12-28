import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ — Early Access, Price, Platforms and Multiplayer',
  description:
    'Motocross The Game FAQ: November 16 2026 Early Access date, $39.99 price, PC only for now, PS5 and Xbox plans, multiplayer, Steam Deck, demo and offline play.',
};

// Verified Q&As — answers use only the official sources checked 2026-12-28
// (Steam appdetails, Steam store HTML, Steam News API, Steam current players API).
// Community-only claims are worded as such. Long-form answers live in the
// early-access-price-and-platforms-faq guide: content/guides/early-access-price-and-platforms-faq.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Motocross The Game early access start?',
    answer:
      'Early Access launched on Steam for Windows on November 16, 2026 (Steam release date "Nov 16, 2026"). The Steam store page says "Early Access opens in November 2026, with Kickstarter backers riding first". The first major update since launch was the Major Physics Update of December 17, 2026.',
  },
  {
    question: 'How much does Motocross The Game cost?',
    answer:
      'It costs $39.99 USD on Steam as of December 28, 2026, with no discount (appdetails price 3999, discount_percent 0). No editions, bundles or DLC listings appear in the Steam appdetails data on that date.',
  },
  {
    question: 'Is Motocross The Game free to play?',
    answer:
      'No. The Steam appdetails data lists is_free as false and a $39.99 price. It is a paid Early Access game; no free demo or free weekend was listed in the Steam news feed between launch and December 28, 2026.',
  },
  {
    question: 'Is Motocross The Game on PS5 or Xbox?',
    answer:
      'Not yet. On December 28, 2026 it is Windows PC only (appdetails platforms: Windows true, Mac and Linux false). The store page says "starting on PC in Early Access, with PlayStation 5 and Xbox Series X|S versions to follow", and Pit Board #1 mentions "version 1.0 on PC, Xbox Series and PlayStation 5". No console date or price is published.',
  },
  {
    question: 'Is Motocross The Game on Xbox Game Pass?',
    answer:
      'No Game Pass listing was found in the official sources checked on December 28, 2026, and the game has not released on Xbox. [Unconfirmed]',
  },
  {
    question: 'Does Motocross The Game have a demo?',
    answer:
      'No demo is listed. The Steam appdetails data has no demos field and the store page has no Demo button as of December 28, 2026. No demo or free-weekend announcement appears in the Steam news feed after the November 16 launch.',
  },
  {
    question: 'Is Motocross The Game multiplayer?',
    answer:
      'Yes. Steam lists Single-player, Multi-player, PvP, Online PvP and Cross-Platform Multiplayer. The store page says "Race online through matchmaking or private lobbies, and chase the clock on live global time-attack leaderboards." The Week 1 patch raised Casual games to up to 20 players.',
  },
  {
    question: 'Can I play Motocross The Game offline?',
    answer:
      'Not according to players. Steam lists Online PvP, and a top Steam review says "NO OFFLINE PLAY AT ALL. Online connection only". The official pages do not describe an offline mode. [Unconfirmed]',
  },
  {
    question: 'Can I play Motocross The Game on Steam Deck?',
    answer:
      'Steam Deck status is unverified. The store page HTML shows bSteamDeck false, the game requires Windows (no Linux build), and a Steam forum user asked "Can I Play the Game on my steam deck ?" on December 24, 2026 with no visible reply. [Unconfirmed]',
  },
  {
    question: 'What are the Motocross The Game PC system requirements?',
    answer:
      'Minimum: Windows 10 64-bit, Ryzen 3 5300G or i3-12100F, 16 GB RAM, RX 6500 XT or GTX 1650 Super, DirectX 11, broadband, 30 GB. Recommended: Windows 11 64-bit, Ryzen 5 5600X or i5-12600K, 32 GB RAM, RTX 3060 Ti, RTX 4060 Ti or RX 6700 XT, DirectX 12, 50 GB (Steam appdetails).',
  },
  {
    question: 'Which languages does the game support?',
    answer:
      'Nine: English (full audio), French, Italian, German, Spanish - Spain, Finnish, Portuguese - Brazil and Swedish (appdetails supported_languages). Only English carries the full-audio asterisk in the list.',
  },
  {
    question: 'Does Motocross The Game have redeem codes?',
    answer:
      'No redeem codes are published. Searches for "Motocross The Game early access code" or "steam code" refer to buying the game or receiving a Steam key (Kickstarter backers got key-retrieval instructions). It is a paid $39.99 Steam game, not a code-based title.',
  },
  {
    question: 'What is the latest Motocross The Game update?',
    answer:
      'The December 17, 2026 Major Physics Update: retuned suspension (springs, dampers, sag, anti-squat), tire changes (tire load bug fix, lateral grip, slide control, rolling resistance), steering retuned, three presets, new settings including Flick Speed and Lean Angle Mode, Freeride mode preview (Reche Canyon), and a launch-crash fix. The last Steam news post is December 20, 2026 (MTG Explained).',
  },
  {
    question: 'What do Steam reviews say about Motocross The Game?',
    answer:
      'On December 28, 2026 the Steam review summary was Mixed: 69% of 1,045 reviews positive, and 71% of the 323 reviews in the last 30 days. Player numbers on the same day: 126 concurrent players (Steam current players API).',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Early Access date, price, platforms, multiplayer, Steam Deck and system requirements — answered from official
        sources checked on December 28, 2026.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
