import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Mycopunk FAQ: Release Date, Price, Platforms & Co-op',
  description:
    'Mycopunk FAQ — release date, Steam and PS5 price, platforms, four-player online co-op, crossplay, solo play, Steam Deck and achievement answers.',
};

// Verified on 2026-11-19 against Steam store data and appdetails (app 3247750),
// the PlayStation Store listing, official Steam announcements and the official
// site. Full evidence chain: keyword-results/mycopunk-sources.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Mycopunk?',
    answer:
      'Mycopunk is a mission-based co-op looter shooter developed by Pigeons at Play and published by Devolver Digital. You play a squad of robot rejects hired by the SAXON corporation to fight a planet-wide fungal outbreak on New Atlas. The Steam description calls it "a hyper-customizable, mission based looter shooter" with "hundreds of hand-crafted upgrades" and four-player co-op.',
  },
  {
    question: 'When did Mycopunk release?',
    answer:
      'Version 1.0 launched on 20 October 2026 on PC and PlayStation 5. The 1.0 announcement describes it as the final Early Access blog post, and the Steam release date is listed as Oct 20, 2026. The game had been in Steam Early Access before that; we have not confirmed the exact Early Access start date from an official source.',
  },
  {
    question: 'What platforms is Mycopunk on?',
    answer:
      'PC via Steam and PlayStation 5. The Steam build is Windows-only (no Mac or Linux build is listed). There is no Xbox version: Microsoft\'s console does not appear on either storefront, and no official announcement has confirmed one. A Switch version has not been announced either.',
  },
  {
    question: 'How much does Mycopunk cost?',
    answer:
      'The Steam list price is $14.99. The PlayStation Store lists the PS5 version at $19.99 and a Deluxe Edition at $26.99; the Deluxe Edition includes the Supporter Pack cosmetics. The PS5 version is also available through PlayStation Plus Extra, so subscribers should check their catalogue before buying.',
  },
  {
    question: 'Is Mycopunk co-op and how many players?',
    answer:
      'Yes. Steam lists Single-player, Multi-player, Co-op and Online Co-op, and the store copy says "4-player co-op". PlayStation 5 lists "1 player; up to 4 players online with PS Plus". There is no local or split-screen mode, and crossplay between PC and PS5 is not supported.',
  },
  {
    question: 'Can you play Mycopunk solo?',
    answer:
      'Yes. Steam lists a Single-player category, and the 1.0 patch notes include solo tuning: the maximum enemy count on threat 3-4 is slightly lowered when playing solo, and Amalgamations that spawn randomly have less health in one- and two-player lobbies.',
  },
  {
    question: 'Does Mycopunk have crossplay or cross-save?',
    answer:
      'No crossplay is supported at the time of writing. Steam does not list a Cross-Platform Multiplayer category, the PS Store listing does not mention it, and the 1.0 notes and post-1.0 roadmap do not announce it. Cross-save is also not announced. PC and PS5 players should assume they need to be on the same platform.',
  },
  {
    question: 'Does Mycopunk run on Steam Deck?',
    answer:
      'Valve\'s official compatibility label was not available in the store data we fetched, so we cannot state it as fact. SteamDeckHQ\'s tested review reports roughly 30 FPS at 50% render scale with FidelityFX upscaling and 4-4.5 hours of battery on the OLED model [Community]. Treat those settings as a starting point, not an official profile.',
  },
  {
    question: 'How many achievements does Mycopunk have?',
    answer:
      'Steam lists 48 achievements, including Best Teammate, Upgrader, Exotic, Collector, Overclocker, Hard Landing, Yeehawwwww!, Space Optimization, ABOMINATION! and Big Damage. The PS5 trophy list is separate and we have not verified its count, so we mark it unconfirmed.',
  },
  {
    question: 'Is there DLC or a Supporter Pack?',
    answer:
      'Yes. Steam lists two DLC entries, and the 1.0 announcement describes the Supporter Pack as containing skins and other cosmetics rather than gameplay. The PlayStation Store\'s Deluxe Edition bundles the game with the Supporter Pack, including chrome skins for each employee and exotic skins for Glider and Scrapper.',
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
