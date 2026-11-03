import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: "Lacey's Flash Games FAQ — Release, Price & Length",
  description:
    "Is Lacey's Flash Games a real game? How long is it, what does it cost, and is it multiplayer? Straight answers from official sources and labelled estimates.",
};

// Answers below are sourced from the Steam store page (fetched 2026-11-03) and
// the Steam demo page (app 3492230). Community-only details are labelled.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "Is Lacey's Flash Games a real game?",
    answer:
      "Yes. It is a commercial Steam release (app ID 3459340) developed by ghosttundra and published by Euroclipse and Brand New Groove. The in-universe website and the lost-Flash-game framing are fiction, but the game itself launched on October 31, 2026.",
  },
  {
    question: "How much does Lacey's Flash Games cost?",
    answer:
      "The Steam list price is US$24.99, with a 15% launch discount to about US$21.24 until November 7, 2026. Regional pricing varies, so check the store page for your currency before buying.",
  },
  {
    question: "What platforms is Lacey's Flash Games on?",
    answer:
      "Windows and SteamOS / Linux. There is no PlayStation, Xbox, Switch, Android, or iOS version as of November 3, 2026. Browser versions on third-party sites are not the Steam build.",
  },
  {
    question: "Is Lacey's Flash Games multiplayer or co-op?",
    answer:
      "No. The Steam page lists single-player only. There is no co-op, no multiplayer mode, and no online play beyond Steam achievements and Family Sharing.",
  },
  {
    question: "Is Lacey's Flash Games a horror game?",
    answer:
      "Yes, it is a psychological horror point-and-click game. Steam's mature-content notice says it contains violence and insinuations of murder, plus blood, corpses, and dismemberment. The cute Flash-game art is the disguise, not a safety rating.",
  },
  {
    question: "How long is Lacey's Flash Games?",
    answer:
      "About 4–5 hours for a typical playthrough, according to the aggregator goood.games. That is an estimate, not an official figure; ending hunting and the ARG can extend it, while a straight run can be shorter.",
  },
  {
    question: "Is there a Lacey's Flash Games demo?",
    answer:
      "Yes. The demo is a separate Steam app (ID 3492230), not a mode inside the full game. Community walkthroughs say it covers the Wardrobe, Petshop, and Love Meter minigames, which is enough to test the core loop and tone.",
  },
  {
    question: "Does Lacey's Flash Games have codes?",
    answer:
      "No redemption codes and no verified administrator code. The Steam page describes no in-game store or currency. The codes players discuss are ARG inputs: Love Meter name pairs, a Base64 email clue, and a login page at laceygames.com.br.",
  },
  {
    question: "Does Lacey's Flash Games support Chinese?",
    answer:
      "No. Steam lists seven languages: English, French, Italian, Spanish (Latin America), Portuguese (Brazil), Russian, and Hungarian. English and Portuguese (Brazil) have full audio; the others are interface and subtitles only.",
  },
  {
    question: "Does Lacey's Flash Games have achievements?",
    answer:
      "Yes, Steam Achievements are listed as a feature. Community guides name at least four: You're tired…, Employee of the Month, Gallery!, and Super Nova. The last one's unlock method is unconfirmed as of November 3, 2026.",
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
