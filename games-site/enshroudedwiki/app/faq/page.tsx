import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Enshrouded FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Enshrouded leave Early Access?',
    answer:
      'Enshrouded left Early Access and launched version 1.0 on 15 October 2026, on Steam and PS5 on the same day. The current build is 1.0.1.2 (build 1287369), released on 4 November 2026. (Official site FAQ; Steam announcements.)',
  },
  {
    question: 'What platforms is Enshrouded on?',
    answer:
      'Enshrouded is available on PC via Steam and on PlayStation 5. An Xbox Series X|S version is planned for Spring 2027 according to the official FAQ; no date beyond that season has been announced. It is also playable through GeForce Now.',
  },
  {
    question: 'How much does Enshrouded cost?',
    answer:
      'The release price is €39.99. Keen Games raised the price by €10 to €39.99 on 8 September 2026, after a period at €22.49 during the Steam PVE Survival Crafting Fest. The announcement states the euro price only; a USD price is not published in that post, so check your regional store page.',
  },
  {
    question: 'How many players can play Enshrouded co-op?',
    answer:
      'Up to 16 players on PC, 8 players on PS5, and 16 players on a PS5 dedicated server. Hosting can be peer-to-peer or through a self-hosted or rented dedicated server. Solo and offline play are also supported. (Official site FAQ.)',
  },
  {
    question: 'Does Enshrouded have crossplay between PC and PS5?',
    answer:
      'Not at launch. The Launch FAQ states there is no cross-platform play at launch, that crossplay is being worked on, and that no estimate is available. Groups should plan by platform until an official announcement says otherwise.',
  },
  {
    question: 'Is there PvP in Enshrouded?',
    answer:
      'No. The official FAQ states there is no PvP mode and none is planned. Enemies attack players, not their bases, so bases do not need defenses against other players.',
  },
  {
    question: 'Do Early Access saves carry over to 1.0?',
    answer:
      'Yes. The Launch FAQ states that Early Access saves carry over and are converted for 1.0, though the developers encourage starting over. Existing saves also have their skill tree reset once the first time 1.0 loads them, and Early Access owners receive three exclusive decorative props.',
  },
  {
    question: 'Does Enshrouded support mods?',
    answer:
      'Not in 1.0. The official FAQ lists mod support as absent from the 1.0 release, so any third-party modification is outside official support. A Steam Workshop implementation had not been announced at the time of writing.',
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
