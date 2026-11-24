import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: "Queen's Domain FAQ: Release Date, Price and Platforms",
  description:
    "Queen's Domain release date, price, platforms, demo, multiplayer, saves and performance, answered from the Steam store page and independent platform testing.",
};

// Verified Q&As only. Sources: Steam store page (app 1799840), Steam demo page
// (app 4081520), RPG Site platform testing (2026-11-08), SIFTER review.
// Anything the developer has not documented is marked unconfirmed.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "When did Queen's Domain release?",
    answer:
      "Queen's Domain released on 30 October 2026. The Steam store page lists that date, and the game launched simultaneously on PC, PS5, Xbox Series X|S, and Nintendo Switch 2.",
  },
  {
    question: "How much does Queen's Domain cost?",
    answer:
      "The standard price is $19.99. Regional pricing varies; the Steam page showed ¥70.00 in the CNY region when checked on 25 November 2026. A soundtrack is sold separately.",
  },
  {
    question: "What platforms is Queen's Domain on?",
    answer:
      "PC via Steam, PlayStation 5, Xbox Series X|S, and Nintendo Switch 2. The Steam store page only lists Windows system requirements, but the console versions are sold separately and were covered in independent platform testing.",
  },
  {
    question: "Is Queen's Domain multiplayer or co-op?",
    answer:
      "No. The Steam store page lists the game as Single-player, and no co-op or multiplayer mode is advertised. There is also no cross-save between platforms.",
  },
  {
    question: "Is there a Queen's Domain demo?",
    answer:
      "Yes. The free demo released on 4 December 2025 and covers the opening area, the first dungeon, and a boss fight in about one hour. Whether demo progress carries into the full game is unconfirmed; neither store page states it.",
  },
  {
    question: "How long is Queen's Domain?",
    answer:
      "Media coverage describes a 40+ hour campaign, but that is an editorial estimate rather than an official playtime. Exploring without a map, hunting optional bosses, and chasing all four endings will take longer.",
  },
  {
    question: "Does Queen's Domain autosave?",
    answer:
      "No. You save manually at Crystal Monuments. Death reloads your last save and discards everything since then, including levels, pickups, and opened shortcuts. Resting at a monument also respawns enemies.",
  },
  {
    question: "Is there a map in Queen's Domain?",
    answer:
      "No. The game has no map screen or minimap, only a compass in the top-right corner. Crystal Monuments act as fast-travel points once activated, and a community-made map circulates online but is not an in-game feature.",
  },
  {
    question: "How does Queen's Domain run on PS5, Switch 2, and Steam Deck?",
    answer:
      "Independent testing found PS5 to have the fastest load times and highest console resolution. Switch 2 has the lowest image quality and the most variable frame rate in busy areas. Steam Deck does not hold a locked 60fps; a 45fps target on OLED or 40fps on LCD is more stable.",
  },
  {
    question: "Is Queen's Domain on Xbox Game Pass?",
    answer:
      "No Game Pass version was found on the store page or in the platform coverage checked on 25 November 2026. The game is sold separately on Xbox Series X|S.",
  },
  {
    question: "How many endings does Queen's Domain have?",
    answer:
      "Four. The weapon used to land the finishing blow on Queen Siraatsu decides the ending, and all four can be earned on one save. The developer has not published the conditions, so the steps are community-reported.",
  },
  {
    question: "How many achievements does Queen's Domain have?",
    answer:
      "53 achievements and trophies, including one completion trophy. They cover area discovery, bosses, quests, collectibles, exploration, the four endings, and full completion.",
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Queen&apos;s Domain FAQ</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, demo, multiplayer, saves, and performance — answered from the Steam store page,
        the demo page, and independent platform testing. Unconfirmed details are labelled as such.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
      <div className="mt-10 bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
        <h2 className="text-white font-semibold mb-2">Still stuck on a fight or a puzzle?</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          The <a href="/guides/all-bosses" className="text-amber-400 hover:underline">boss guide</a> covers the order and
          weaknesses, and the{' '}
          <a href="/guides/tower-of-knowledge-walkthrough" className="text-amber-400 hover:underline">
            Tower of Knowledge walkthrough
          </a>{' '}
          covers the gargoyle puzzle and the six-book shelf.
        </p>
      </div>
    </div>
  );
}
