import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Dumpster Gang FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// Verified Q&As (fact baseline 2026-12-20). Every answer traces to the research
// packet sources (O1–O8 official, C1–C2 community); community-only claims are
// marked "(Community-reported)" and gaps are marked "[Unconfirmed]".
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "What is Dumpster Gang and when did it release?",
    answer:
      "Dumpster Gang is a 1–4 player online co-op raccoon sandbox from developer Coyote House Games and publisher Curve Games. It launched on PC (Steam, Xbox on PC, and PC Game Pass) on December 3, 2026, with PlayStation 5, Xbox Series X|S, and Nintendo Switch 2 versions announced for March 2027 (no exact date yet).",
  },
  {
    question: "How much is Dumpster Gang and is it on Game Pass?",
    answer:
      "It costs $9.99 USD / €9.99 EUR / £7.99 GBP. A 15% launch discount ran through December 17, 2026 and has ended — Steam showed the full $9.99 price with no discount on December 20, 2026. The game launched day one on PC Game Pass and is also sold on Steam and Xbox on PC; console pricing has not been announced [Unconfirmed].",
  },
  {
    question: "Which platforms is Dumpster Gang on — PS5, Xbox, Switch 2?",
    answer:
      "On PC now via Steam, Xbox on PC, and PC Game Pass. PlayStation 5, Xbox Series X|S (and Xbox Game Pass), and Nintendo Switch 2 are announced for March 2027 with no exact date yet. No Switch 1 or Xbox One version has been announced.",
  },
  {
    question: "Is Dumpster Gang crossplay, and can Steam play with PC Game Pass?",
    answer:
      "Crossplay is unconfirmed: Steam lists Online Co-op but no Cross-Platform Multiplayer tag, and no official announcement mentions crossplay. Steam ↔ PC Game Pass crossplay in particular is [Unconfirmed]; lobbies are joined through Steam friend invites and in-game invite codes (v1.0.1 and v1.0.2 fixed invite-code bugs).",
  },
  {
    question: "How many players can play, and does it have split-screen or matchmaking?",
    answer:
      "1–4 players online, with solo supported. Steam lists Online Co-op only — no local multiplayer, split-screen, or shared-screen mode. There is no public matchmaking or random queue (Community-reported); players group up with Steam friend invites or the in-game invite code.",
  },
  {
    question: "Is the Dumpster Gang demo still available, and what's in it?",
    answer:
      "The free demo (Steam appid 4895870) launched October 19, 2026 for Steam Next Fest and was still described as available on Steam in the December 1, 2026 announcement. It includes a suburban home, a rural farm, and forest training grounds, plus select skins and emotes, with 1–4 player online co-op. Demo length and save transfer to the full game are [Unconfirmed].",
  },
  {
    question: "Is Dumpster Gang Steam Deck Verified, and what are the PC specs?",
    answer:
      "Yes — the developers announced Steam Deck Verified on December 15, 2026. Minimum specs: 64-bit OS, Intel Core i5-4670K or AMD FX-8350, 8 GB RAM, GeForce GTX 1050 or Radeon RX 550, DirectX 12. Recommended: Core i5-10600K or Ryzen 5 2600, 12 GB RAM, GeForce GTX 1660 Ti or Radeon RX 5700, DirectX 12. Storage space is not listed [Unconfirmed].",
  },
  {
    question: "How many achievements does Dumpster Gang have?",
    answer:
      "27 achievements. They cover 10 main-mission clears (Welcome to the Gang through Belly of the Beast), 10 '100%' achievements for clearing every optional challenge in each mission, hat/coat/emote/unique-item collection goals, every bonus mission, and a hidden crown challenge (0.3% global completion) — per official Steam global stats on December 20, 2026.",
  },
  {
    question: "What do players think of Dumpster Gang?",
    answer:
      "Steam shows 1,845 user reviews at 94% positive ('Very Positive') as of December 20, 2026. Praise focuses on co-op chaos, cute raccoons, hats, and replayable extra objectives; frequent complaints (Community-reported) include no matchmaking, an aggressive Exterminator, some online connection issues, and fiddly object interactions.",
  },
  {
    question: "Does Dumpster Gang have toys/merch or updates planned?",
    answer:
      "No official toys or merchandise have been announced [Unconfirmed] — the only extras found are in-game cosmetics and hideout decorations. Post-launch support so far is three patches: v1.0.1 (December 9, 2026), v1.0.2 (December 17, 2026), and v1.0.2.1 (December 18, 2026). Consoles are announced for March 2027, but there is no official roadmap or date for future content [Unconfirmed].",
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
