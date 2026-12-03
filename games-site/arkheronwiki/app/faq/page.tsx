import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Arkheron FAQ: Price, Platforms and Crossplay',
  description:
    "Arkheron FAQ covering release date, price, platforms, crossplay, team size, Friend Pass, Eternals, Relics and Early Access progression, from official sources.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'How much does Arkheron cost?',
    answer:
      'The standard edition is $24.99 in the US, confirmed by Bonfire’s Steam announcement. A Supporter Edition is also sold; community coverage lists it at $49.99 with cosmetic packs. Regional prices vary.',
  },
  {
    question: 'When did Arkheron release?',
    answer:
      'Arkheron launched into Steam Early Access on 27 November 2026, with versions on PC via Steam, PlayStation 5 and Xbox Series X|S.',
  },
  {
    question: 'Does Arkheron have crossplay?',
    answer:
      'Yes. The Steam page lists cross-platform multiplayer, and the official site covers PC, PS5 and Xbox Series X|S. Crossplay also applies to Friend Pass parties.',
  },
  {
    question: 'How many players are on a team?',
    answer:
      'Teams are three players. Ascension is built around trios climbing the Tower; Spires is a pure 3v3 arena. A classic Ascension lobby is community-reported as 15 teams of three, with an official adaptive 30-player map variant also in the build.',
  },
  {
    question: 'What is the Friend Pass?',
    answer:
      'A free download that lets a player who does not own Arkheron join an owner’s party. The official site says Friend Pass players can join Ascension and Spires; free play was extended through 20 December 2026.',
  },
  {
    question: 'How many Eternals are in Arkheron?',
    answer:
      'Steam lists 13 Eternals at launch. The official 1.0 patch notes list 10 as active (Shasur, Dahla, Irenna, Hollow, Ravah, Vaton, Leodin, Penelope, Karriv, Edani) and three as inactive (Rynshi, Grimwold, Tsu’bo).',
  },
  {
    question: 'What are Relics?',
    answer:
      'Relics are equippable items that grant abilities. Two from one set unlock a set bonus; four transform you into that Eternal and grant a fifth ability. Mixing two sets creates a Shattered build with two separate two-piece bonuses.',
  },
  {
    question: 'Does Arkheron have codes?',
    answer:
      'No. Arkheron is buy-to-play and does not use redeem codes for items or currency. There is no codes page because there are no codes to redeem.',
  },
  {
    question: 'Is there ranked play?',
    answer:
      'Ranked is planned but not fully launched at the time of writing. The 1.0 patch notes mention ranked bug fixes, and community coverage says Ranked was tested in August 2026 with fuller support expected after Early Access.',
  },
  {
    question: 'Will Early Access progress carry over?',
    answer:
      'Bonfire has not published a blanket statement that Early Access progression will be wiped. Only the pre-launch tech test was officially wiped before Early Access. Treat a full Early Access wipe as unconfirmed until Bonfire announces one.',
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
