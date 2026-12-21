import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Glory To The Heroes FAQ — Release, Price & Multiplayer',
  description:
    'Glory To The Heroes FAQ: release date, price, PC specs, PS5 and Xbox status, player counts, solo play, wipes and mods, answered from official Steam sources.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Glory To The Heroes release?',
    answer:
      'Glory To The Heroes entered Steam Early Access on October 9, 2026 at 16:00 UTC (19:00 Kyiv) for Windows PC. The developer is Deaf Tone Games, which also publishes the game (Official: Steam announcement "Global Early Access Launch Times", Oct 9, 2026; Steam appdetails).',
  },
  {
    question: 'How much does Glory To The Heroes cost?',
    answer:
      'The regular Early Access base price is US$29.99 / EUR 27.99 with regional pricing. On December 21, 2026 the US Steam API showed a 30% discount to $20.99. The developer says it plans to raise the price as content is added during Early Access, with a further increase at version 1.0 (Official: Steam FAQ & Roadmap, Oct 4, 2026; Steam appdetails).',
  },
  {
    question: 'Is Glory To The Heroes coming to PS5, Xbox or console?',
    answer:
      'No console version has been announced as of December 21, 2026. Steam lists Windows as the only platform, and the official FAQ says the Early Access launch is on Steam for Windows PC. That is not a promise that consoles will never happen, only that nothing is announced (Official: Steam appdetails; FAQ & Roadmap).',
  },
  {
    question: 'Does Glory To The Heroes work on Steam Deck?',
    answer:
      'Steam has not shown a Steam Deck Verified badge in the store page data we checked on December 21, 2026, and the page data flags Steam Deck support as false. Actual playability on Steam Deck is [Unconfirmed]. Check the live Steam page before relying on it (Official: Steam store page data).',
  },
  {
    question: 'What PC specs do I need?',
    answer:
      'Minimum: Windows 10 64-bit, Ryzen 5 1600X or i5-7600K, 16 GB RAM, GTX 1080 / RTX 3060 / RX 5700, DirectX 12, broadband internet, 45 GB storage. Recommended: Windows 10/11 64-bit, Ryzen 7 3700X or i5-9600K, 32 GB RAM, RX 7600 XT / RTX 5070 / 4070 Ti, DirectX 12, broadband internet, 45 GB (Official: Steam appdetails, Dec 21, 2026).',
  },
  {
    question: 'Does Glory To The Heroes support controllers?',
    answer:
      'Not for full gameplay. The official FAQ says the game does not have full controller support and recommends a mouse and keyboard. Gamepads and remote controllers are supported only for controlling FPV drones (Official: Steam FAQ & Roadmap, Oct 4, 2026; Steam appdetails categories).',
  },
  {
    question: 'How many players can play together?',
    answer:
      'Contact supports 24-48 players per match. Operations servers support up to 48 players in PvPvE, and PvE co-op supports up to 24 players. Frontline is a persistent PvPvE mode where faction AI fills slots and beyond, up to 120 AI per team (Official: Steam FAQ & Roadmap; Steam patch 0.1.95).',
  },
  {
    question: 'Can I play Glory To The Heroes solo or offline?',
    answer:
      'You can join multiplayer battles without a premade squad in both matchmaking and persistent servers, though cooperation is central. Offline PvE Training is available for solo practice, but it does not carry over online stash, quests or progression. There is no single-player story campaign at launch; it is planned for later Early Access or version 1.0 (Official: Steam FAQ & Roadmap).',
  },
  {
    question: 'Is Glory To The Heroes an extraction shooter?',
    answer:
      'It blends both styles. The developer describes objective-based mil-sim squad battles (similar to RAAS/AAS) mixed with extraction features: persistent characters, survival elements, a personal stash, progression, gear and loot, weapon customization, vendors and assignments. In play, surviving to help win or extracting safely both matter, and recovery rules depend on the battle outcome (Official: Steam announcement, Oct 1, 2026; FAQ & Roadmap).',
  },
  {
    question: 'Will my progress be wiped during Early Access?',
    answer:
      'Yes, wipes are planned as part of major game updates that alter progression, economy and balance. Your online character has persistent progression, money, tasks and a stash, and your Ukrainian character shares them between PvE co-op and PvPvE. Offline PvE Training stays separate (Official: Steam FAQ & Roadmap, Oct 4, 2026).',
  },
  {
    question: 'Does Glory To The Heroes have mods or Steam Workshop support?',
    answer:
      'As of December 21, 2026, Steam Workshop is not listed among the game features, and none of the 42 official Steam announcements or the official roadmap mention mod tools. The in-game Workbench Workshop is a crafting and assembly menu with 24 recipes added in patch 0.2.7, not a mod platform. Third-party mod support is [Unconfirmed] (Official: Steam appdetails; Steam patches 0.2.7, 0.2.75).',
  },
  {
    question: 'Is this the same as the Glory To The Heroes movie or documentary?',
    answer:
      'No. This site covers only the Steam game Glory To The Heroes (appid 2239670) developed by Deaf Tone Games, released in Early Access on October 9, 2026. Search terms mentioning a 2023 film, documentary or movie refer to different works or to older 2023 game trailers and alpha footage (Editorial note).',
  },
  {
    question: 'What languages are supported?',
    answer:
      'Steam lists nine languages: English, Ukrainian, French, Italian, German, Spanish (Spain), Simplified Chinese, Polish and Brazilian Portuguese. Ukrainian is the only language with full audio support (Official: Steam appdetails, Dec 21, 2026).',
  },
  {
    question: 'How long will Glory To The Heroes be in Early Access?',
    answer:
      'The developer estimated "up to 24 months in Early Access, starting in October 2026", and says the timing of version 1.0 depends on development and testing progress. The goal for 1.0 is a complete single-player story campaign (Official: Steam Early Access Q&A).',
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
