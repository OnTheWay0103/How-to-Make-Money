import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Hunting Simulator 3 FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Hunting Simulator 3 release?',
    answer:
      'Hunting Simulator 3 launched on October 29, 2026 for PC (Steam), PlayStation 5 and Xbox Series X|S. Nacon announced the date and the game is available now. There is no PS4, Xbox One or Nintendo Switch version.',
  },
  {
    question: 'How much does Hunting Simulator 3 cost?',
    answer:
      'At launch the PC version was listed at $39.99 and the console versions at $49.99, with a higher-priced Apex Predator Edition. Prices vary by region and retailer and can change, so check your store before buying. These figures are the launch listings, not a permanent price guarantee.',
  },
  {
    question: 'Does Hunting Simulator 3 have multiplayer or co-op?',
    answer:
      'Not at launch. The game shipped single-player only, with no co-op and no split screen. Nacon’s roadmap plans a free four-player free hunt with built-in voice chat in 2027. That first multiplayer update does not support crossplay, according to Nacon’s FAQ.',
  },
  {
    question: 'Is Hunting Simulator 3 crossplay?',
    answer:
      'Not in the first multiplayer update. Nacon’s FAQ says the initial online release does not support crossplay, so a PC player and a console player cannot share a reserve in that version. Nacon has not dated crossplay for a later update.',
  },
  {
    question: 'How many animals are in Hunting Simulator 3?',
    answer:
      'Nacon states 37 species at launch: 19 in Colorado and 18 in Texas. Only a subset is named in Nacon’s written announcements, so the full list is partly community-compiled. The in-game regional encyclopedia is the authoritative source.',
  },
  {
    question: 'How big are the maps?',
    answer:
      'There are two reserves, Colorado and Texas, each roughly 100 km² according to Nacon. Colorado is forest, mountain and valley; Texas is plains, scrub and desert. A paid European Reserve DLC and two further map DLCs are on the roadmap.',
  },
  {
    question: 'Is there a demo or a Game Pass version?',
    answer:
      'No demo and no Game Pass launch have been confirmed. Hunting Simulator 3 is a paid title on Steam, PS5 and Xbox Series X|S. If a demo or subscription release is announced, this page will be updated with a source and date.',
  },
  {
    question: 'Does Hunting Simulator 3 have a skill tree?',
    answer:
      'No. Progression is equipment-based: you earn credits through contracts and harvests and spend them on rifles, scopes, a backpack, a dog crate and lodge upgrades. Nacon’s FAQ confirms there is no skill tree, so gear choice is the main way to improve your loadout.',
  },
  {
    question: 'Can you play Hunting Simulator 3 on PS4, Xbox One or Switch?',
    answer:
      'No. The game is current-gen and PC only: PlayStation 5, Xbox Series X|S and PC via Steam. Nacon has not announced last-gen or Nintendo Switch versions. The PS5 version is marked PS5 Pro Enhanced.',
  },
  {
    question: 'Is Hunting Simulator 3 on Steam Deck?',
    answer:
      'Steam Deck compatibility has not been officially confirmed. The PC version supports DLSS and frame generation, but that does not guarantee Deck performance. Check the Steam store’s Deck compatibility badge before buying for handheld play.',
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
