import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Deep Rock Galactic: Rogue Core FAQ: Price and Platforms',
  description:
    'Deep Rock Galactic: Rogue Core FAQ: Early Access release date, price, Steam platforms, crossplay, Game Pass, solo play, and what carries over between runs.',
};

// Verified Q&As for Update 03 (2026-11-04). Official facts come from the Rogue
// Core site and Steam listing; media-only claims are worded as reported.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Deep Rock Galactic: Rogue Core release?',
    answer:
      'It launched in Steam Early Access on 20 May 2026. The current major patch at the time of this page is Update 03, released on 4 November 2026. There is no announced 1.0 date.',
  },
  {
    question: 'How much does Rogue Core cost?',
    answer:
      'KitGuru reported a Steam price of £24.99 at launch. Regional pricing varies, and the store page is the only reliable current price. Owners of Deep Rock Galactic can get a "complete the Bundle" discount, but the official FAQ says it must be bought through the bundle rather than the standalone game.',
  },
  {
    question: 'What platforms is Rogue Core on?',
    answer:
      'Steam on Windows PC is the only confirmed platform. Asked about consoles, the official FAQ says: "We hope so, but we\'re not working on it right now." No PlayStation, Xbox, or Switch version has been announced.',
  },
  {
    question: 'Does Rogue Core support crossplay?',
    answer:
      'Crossplay is not confirmed. Only the Steam version exists, so there is no second platform to play with. Steam online co-op works within Steam. Treat any claim of console crossplay as unconfirmed until an official announcement.',
  },
  {
    question: 'Is Rogue Core on Xbox Game Pass?',
    answer:
      'No Game Pass release has been announced. The game is sold on Steam in Early Access. If that changes, the official site and Steam page will be the first places to confirm it.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'No public demo is listed on the Steam page at the time of writing. Ghost Ship Games ran closed playtests before Early Access, but access was limited and is not the same as a demo. Do not assume a demo exists because a key site lists one.',
  },
  {
    question: 'How many players can play co-op?',
    answer:
      'One to four players in online co-op. The official site calls it a "1-4 player co-op roguelite." There is no local split-screen or LAN mode listed; community sources describe online lobbies only.',
  },
  {
    question: 'Can you play Rogue Core solo?',
    answer:
      'Yes. Solo is fully supported and gives you the Cooper drone, which can carry toolboxes, mine on command, provide supporting fire, and revive you while it has charges. Enemy health is lower in solo, but the mission timer still runs.',
  },
  {
    question: 'Is Rogue Core a DLC or a sequel to Deep Rock Galactic?',
    answer:
      'It is a standalone game, not DLC. The official FAQ says it exists separately because it introduces new mechanics and progression systems, and because the developers wanted an Early Access period. It is set in the same Hoxxes universe but is not "Deep Rock Galactic 2."',
  },
  {
    question: 'Does Rogue Core have official mod support?',
    answer:
      'No official mod support, Steam Workshop, or mod.io integration has been announced. Community-made Nexus mods exist, but they are unofficial and can break after a patch. This site does not treat them as supported features.',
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
      <div className="mt-10 border-t border-[#1d3038] pt-5 text-sm text-gray-500 leading-relaxed">
        <p className="mb-2">
          Sources: the official <a className="text-amber-400 hover:underline" href="https://www.deeprockgalactic.com/roguecore">Rogue Core site and FAQ</a>,
          the <a className="text-amber-400 hover:underline" href="https://store.steampowered.com/app/2605790/">Steam store page</a>,
          and <a className="text-amber-400 hover:underline" href="https://www.kitguru.net/desktop-pc/mustafa-mahmoud/deep-rock-galactic-rogue-core-launches-in-early-access-to-mixed-reviews/">KitGuru&apos;s Early Access report</a>
          (all accessed 2026-11-14). Price is a media-reported launch figure, not an official USD price.
        </p>
        <p>
          Need more detail? Read the <a className="text-amber-400 hover:underline" href="/guides/beginner-guide">beginner guide</a>,
          the <a className="text-amber-400 hover:underline" href="/guides/co-op-multiplayer-guide">co-op guide</a>,
          or the <a className="text-amber-400 hover:underline" href="/guides/gatekeeper-boss-guide">Gatekeeper boss guide</a>.
        </p>
      </div>
    </div>
  );
}
