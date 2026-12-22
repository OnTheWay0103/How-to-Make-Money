import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Rejected Draft FAQ: Release, Price, Demo and Platforms',
  description:
    'Rejected Draft FAQ: release date, price, platforms, PC specs, demo carryover, multiplayer status, codes, cheats, dev password and Early Access plans.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Rejected Draft release?',
    answer:
      'Rejected Draft entered Steam Early Access on November 11, 2026 at 6:00 AM PST. It is developed by Kuzzi and published by KuzziGames, and it is listed for Windows, macOS and Linux (Official: Steam appdetails; November 4, 2026 Steam announcement).',
  },
  {
    question: 'How much does Rejected Draft cost?',
    answer:
      'The US list price is $12.99. On December 22, 2026 the Steam appdetails API showed a 20% discount to $10.39, and the store page listed the promotion as ending January 4. The launch discount was 24% through November 24. The Early Access Q&A says the developer does not currently plan to change the price at 1.0, and there are no microtransactions, paid boosts or premium currency (Official: Steam appdetails; Steam store page and EA Q&A; Oct 29, 2026 announcement).',
  },
  {
    question: 'What platforms is Rejected Draft on?',
    answer:
      'Steam lists Windows, macOS and Linux. No PlayStation, Xbox, Switch or phone version has been announced as of December 22, 2026. The game is single-player only and uses Steam Achievements, Steam Cloud, Steam Leaderboards and Family Sharing (Official: Steam appdetails).',
  },
  {
    question: 'What are the PC system requirements?',
    answer:
      'Minimum on Windows: Windows 7 or higher, 1.1 GHz processor, 2 GB RAM, any integrated graphics card with WebGL support, and 1 GB storage. Recommended: 2 GHz processor, 4 GB RAM, 1 GB storage. macOS needs 10.15 Catalina or later with a Metal capable GPU; Linux needs Ubuntu 20.04 LTS with OpenGL 3.0+. The Steam client itself now supports Windows 10 and later (Official: Steam appdetails; Steam store page).',
  },
  {
    question: 'Is there a free demo or web version?',
    answer:
      'Yes. Steam offers a free demo (separate appid 4762480) that the developer described as having 100+ hours of content. The official site kuzzigames.com also hosts a free browser version. Steam demo progress carries into the full Steam game up to 1e51 Quintessence, while the web version and Steam version are completely separate games and web saves do not transfer to Steam (Official: Steam announcements Oct 29 and Nov 4, 2026; kuzzigames.com).',
  },
  {
    question: 'Does Rejected Draft have multiplayer or co-op?',
    answer:
      'No. Steam lists Rejected Draft as Single-player with no Multi-player or Co-op categories. It does have online comparison features: 50 Steam Leaderboards, Steam Achievements, and Steam Cloud. Community references describe 50 boards split into 7 general, 3 minigame, 38 universe and 2 mode boards (Official: Steam appdetails; Steam store page; Community: RejectedDraft Wiki leaderboards page).',
  },
  {
    question: 'How long is Rejected Draft and how long is Early Access?',
    answer:
      'The Early Access Q&A says the current build is playable from the beginning through the current endgame and contains more than 500 hours of progression, with the developer expecting roughly 2-3 months in Early Access. The October 16, 2026 developer update said the full game is on track for 5,000 hours for the most dedicated players. The December 8 announcement said the final 5 Universes and ultimate ending will be added before 1.0 at no additional cost (Official: Steam EA Q&A; Steam announcements Oct 16 and Dec 8, 2026).',
  },
  {
    question: 'Does Rejected Draft have codes?',
    answer:
      'Yes. The developer posted seven secret codes in Steam Discussions (for Battle Speedup, Temporal Skips, Cards and a special Brush), the December 8, 2026 announcement added four holiday codes, and community threads report credits and seasonal codes. Codes are entered under Settings in the Secret Codes window, and some require universe clears. All codes are released through public announcements, never private distributions (Official: Steam announcements Nov 4 and Dec 8, 2026; developer Steam discussion reply).',
  },
  {
    question: 'Does Rejected Draft have cheats, a cheat menu or a dev password?',
    answer:
      'No official cheat menu has been documented, and no public developer password is known as of December 22, 2026 [Unconfirmed]. Community guides mention a DevTools password field but provide no working password. Community references say modified saves can be kept out of leaderboards with the Exclude from Leaderboards setting, and cheating on leaderboards otherwise permanently removes leaderboard participation (Community: rejecteddraft.wiki leaderboards page; rejecteddraft.org).',
  },
  {
    question: 'Where is the Rejected Draft Discord or Reddit community?',
    answer:
      'The Steam Early Access Q&A says Rejected Draft has an active Discord community of more than 6,000 members. The official site kuzzigames.com links the Discord and the Rejected Draft subreddit (r/RejectedDraft), and the developer posts updates in Steam Discussions (Official: Steam EA Q&A; kuzzigames.com).',
  },
  {
    question: 'Is Rejected Draft a wiki or guide site?',
    answer:
      'This site is an unofficial fan-made guide hub for the Steam game Rejected Draft (appid 4574820) by Kuzzi / KuzziGames. It is not affiliated with the developer. It covers the Steam Early Access build; the browser and demo builds can differ from it (Official: Steam appdetails; site About page).',
  },
  {
    question: 'How is Rejected Draft reviewed?',
    answer:
      'On December 22, 2026 the Steam store page showed 73% of 365 user reviews positive (Mostly Positive), and the last 30 days showed 67% of 149 positive (Mixed). Review counts change daily. Top-rated reviews praise the long progression loop and criticise brush randomness and repeated universe farming (Official: Steam store page snapshot; Community: Steam user reviews).',
  },
  {
    question: 'What is Rejected Draft about?',
    answer:
      'You play a sketch thrown into the wastebasket by your artist and climb back through a Gallery of community-drawn sketches, from rough sketches and historical portraits to masterpieces. It is a long-form incremental autobattler with more than 60 battle stats, skill trees, multiple currencies, prestige layers and automation (Official: Steam store page About This Game).',
  },
  {
    question: 'Will the price change when Rejected Draft leaves Early Access?',
    answer:
      'The Early Access Q&A says: "We do not currently plan to change the price when Rejected Draft leaves Early Access." Prices and discounts on the store page can still change during Early Access; the $10.39 sale price is a December 22, 2026 snapshot (Official: Steam Early Access Q&A; Steam appdetails).',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer status, demo carryover, codes and Early Access plans — answered from official sources and labelled where only the community supports a claim.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
