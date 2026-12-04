import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Quick FAQ — Before You Buy',
  description:
    "Quick answers before you buy PAYDAY: Aces High: supported headsets, Quest-to-PC crossplay, the $24.99 price, and whether it works on Quest 2 or PSVR2.",
};

// 8 verified Q&As. Sources are named inline; anything only reviews support is
// worded as community-reported. Deeper detail lives on /guides/faq.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did PAYDAY: Aces High release?',
    answer:
      'November 5, 2026, on Meta Quest 3/3S and PC VR via SteamVR (including Steam Frame). It is a VR-only, four-player co-op heist shooter by Fast Travel Games, licensed from Starbreeze.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'The standard price is $24.99 on both Meta Quest and Steam. Existing PAYDAY, PAYDAY 2 or PAYDAY 3 owners on Steam get 10% off until December 31, 2026. Regional pricing varies.',
  },
  {
    question: 'Which headsets are supported?',
    answer:
      'Meta Quest 3 and Quest 3S standalone, and PC VR via SteamVR (Steam Frame, Valve Index, Oculus Rift S, Quest via Link). Quest 2 is not supported, and there is no PSVR2 version at launch.',
  },
  {
    question: 'Does crossplay work between Quest and PC VR?',
    answer:
      'Yes, according to the Steam store’s Cross-Platform Multiplayer flag. There is no cross-buy, though: a mixed crew buys one copy per store, and progress does not transfer between them.',
  },
  {
    question: 'Can I play it on Quest 2?',
    answer:
      'No. The Meta Store listing names only Quest 3 and Quest 3S, so Quest 2 is unsupported at launch. If you own a VR-ready PC, the SteamVR version works through Quest Link.',
  },
  {
    question: 'Is there a PSVR2 or PS5 version?',
    answer:
      'Not at launch. The developer described a “possible PS VR2 launch later” with no date, and there was no PlayStation Store listing at launch. There is no Xbox version either.',
  },
  {
    question: 'Is it an official PAYDAY game?',
    answer:
      'It is an officially licensed PAYDAY-universe game, developed and published by Fast Travel Games under license from Starbreeze. It is a new VR spin-off, not a mainline Starbreeze-developed sequel.',
  },
  {
    question: 'Can I still play the demo or playtest?',
    answer:
      'The free demo ran October 19–26, 2026 during Steam Next Fest and has closed. There is no announced second public demo; the game is already on sale.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Quick, sourced answers to the questions that come up before buying PAYDAY: Aces High. For the full FAQ —
        engine, review scores, Steam keys and more — read the <a href="/guides/faq" className="text-amber-400 hover:underline">in-depth FAQ guide</a>.
      </p>
      <FAQ items={FAQ_ITEMS} />
    </div>
  );
}
