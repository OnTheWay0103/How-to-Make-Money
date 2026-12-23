import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "A Game About Digging A Hole Together FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  { question: 'When did A Game About Digging A Hole Together release?', answer: 'It launched on December 4, 2026 at 11:00 PM JST, according to the publisher Shochiku release announcement. The Steam store page lists the release date as December 4, 2026, and the rokaplay Help Center confirms the game is a full release, not Early Access (Official: Shochiku; Steam store page; rokaplay Help Center).' },
  { question: 'How much does A Game About Digging A Hole Together cost?', answer: 'The list price is $5.99 USD on Steam, and the publisher quoted $/EUR 5.99 in its release-day press release. The Steam API showed no discount on December 23, 2026. Owners of the 2025 original can buy through a Steam bundle and pay only for the game they do not already own (Official: Steam appdetails; rokaplay press release).' },
  { question: 'What platforms is A Game About Digging A Hole Together on?', answer: 'PC via Steam, Epic Games Store and Xbox on PC, plus PlayStation 5 and Xbox Series X|S. Shochiku announcement lists Nintendo Switch 2 on the launch day, while rokaplay press release says early 2027, and Patch 1.0.4 says the Switch 2 version is on a different version and crossplay with it is pending (Official: Shochiku; Games Press; Steam News).' },
  { question: 'Is A Game About Digging A Hole Together on Xbox Game Pass?', answer: 'Yes, from day one. The Shochiku release announcement says the game will also be playable on Xbox Game Pass from day one, and rokaplay press release names Xbox Game Pass among the launch platforms (Official: Shochiku; rokaplay press release).' },
  { question: 'Is there split screen or local co-op?', answer: 'No. Co-op is online only, for 1 to 4 players. More than four players is not possible (Official: rokaplay Help Center).' },
  { question: 'How do I play with friends?', answer: 'The host starts or loads a game and gets a code in the game; friends type that code to join. The Help Center recommends the player with the best internet connection as host. You can kick a player with Q on keyboard or Y on controller (Official: rokaplay Help Center).' },
  { question: 'Is crossplay supported, and does it work with Nintendo Switch 2?', answer: 'Crossplay is supported across supported platforms, for example Steam and Xbox. Patch 1.0.4 says crossplay with all other platforms still works except Nintendo Switch 2, which is on a different game version while patches wait for Nintendo approval (Official: rokaplay Help Center; Steam News Patch 1.0.4).' },
  { question: 'How do I save my progress?', answer: 'Walk to the shop on the left and interact with the Greeting Cards to save at any time. The game also autosaves every 5 minutes since the December 7 update, and autosave can be turned off in settings (Official: rokaplay Help Center; Steam News).' },
  { question: 'How do keys and the good ending work?', answer: 'There is one key per run, and you collect all three on the same save. Players found them deep down in the rock layer and further below. Patch 1.0.4 added a failsafe so a key that does not spawn is given anyway (Official: rokaplay Help Center; Steam News).' },
  { question: 'How many achievements are there and what is the latest patch?', answer: 'Steam lists 20 achievements, including A Winner is You for the good ending and Collector for filling the exhibition space. The latest patch is 1.0.4 (December 18, 2026), with an Xbox update on December 22 (Official: Steam achievements; Steam News).' },
  { question: 'Is there a demo or codes for A Game About Digging A Hole Together?', answer: 'No free demo is listed on the Steam store page, and there is no redeem-code system: the game is a $5.99 paid title. Searches for money glitches also have no official basis (Official: Steam store page; rokaplay Help Center).' },
  { question: 'What should I do if multiplayer is not working?', answer: 'Leave the game, restart it and join again. If you see an incompatible game version error, make sure all players have the latest update and restart the game or Steam (Official: rokaplay Help Center).' },
  { question: 'How long is a run and do I need the first game?', answer: 'The Help Center says a run is about 2 to 3 hours and the store page says around 2 to 4 hours for a first run. Together is a standalone game; you do not need the first game to play (Official: rokaplay Help Center; Steam store page).' },
  { question: 'How is A Game About Digging A Hole Together reviewed?', answer: 'On December 23, 2026 the Steam store page showed Mixed (285 reviews), 60% positive. Review counts change daily (Official: Steam store page snapshot).' },
  { question: 'Is this an official site?', answer: "No. This is an unofficial fan-made guide hub for A Game About Digging A Hole Together (Steam appid 4018610) and is not affiliated with Mi'pu'mi Games GmbH, rokaplay Select or Shochiku. It covers the Steam build and labels community-only claims (Official: Steam appdetails; site About page)." },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, Game Pass, multiplayer, keys and patch 1.0.4 — answered from official sources and labelled where only the community supports a claim.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
