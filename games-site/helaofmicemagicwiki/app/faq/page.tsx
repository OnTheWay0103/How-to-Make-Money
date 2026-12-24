import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Hela: of Mice & Magic FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// 15 verified Q&As. No answer without a source; community-only claims are labelled.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  { question: 'When did Hela: of Mice & Magic release?', answer: 'It launched on December 1, 2026. The Steam store page lists Dec 1, 2026 and the developers say all platforms launched at the same time (Official: Steam appdetails; Windup official FAQ on Steam).' },
  { question: 'How much does Hela: of Mice & Magic cost?', answer: 'The Steam list price is $29.99 USD. The Steam API showed no discount on December 24, 2026. A 10% Steam bundle with Moomin: Midsummer Madness launched on December 9, 2026 (Official: Steam appdetails; Steam News).' },
  { question: 'What platforms is Hela: of Mice & Magic on?', answer: 'PC (Steam, Epic Games Store, Xbox PC), PlayStation 5, Xbox Series X|S and Nintendo Switch 2, all on December 1, 2026. Steam lists Windows only, so there is no macOS or Linux version. No PS4, Xbox One or original Switch version has been announced (Official: Steam appdetails; Windup official FAQ; Steam News).' },
  { question: 'Is Hela: of Mice & Magic on Xbox Game Pass?', answer: 'Yes, it was a day-one Xbox Game Pass title for PC and Xbox Series X|S. Community guides say Xbox consoles need a Game Pass Essential, Premium or Ultimate plan for online co-op. (Official: Windup official FAQ on Steam; Steam News).' },
  { question: 'How many players can play? Is there split screen or local co-op?', answer: 'Solo, two-player local split-screen, or online with up to four players. You can mix split-screen and online: at most two players per device and four human players in a session. The Shade System fills empty slots with up to three copies of your mouse (Official: Windup official FAQ on Steam; Steam store page).' },
  { question: 'Is crossplay supported, and do I need an Epic Games account?', answer: 'Crossplay uses Epic Online Services and requires a free Epic Games account. Since Patch 1.3.1 (December 17, 2026) Steam players can choose Steam Only instead, which needs only Steam accounts. Players in different modes cannot see or join each other (Official: Steam News Patch 1.3.1; Steam Only Multiplayer guide).' },
  { question: 'Does Hela have a code or redeem codes?', answer: 'No. Hela is a $29.99 buy-to-play game with no redeem-code system. Searches for a "safe code" refer to in-game puzzles, not store codes (Official: Steam appdetails; Windup official FAQ on Steam).' },
  { question: 'How many achievements does Hela have?', answer: 'Steam lists 30 achievements, from Enchanté (meet the Witch) to The World Is Yours (finish the main story). The achievements page shows all names and descriptions (Official: Steam achievements page; Steam API).' },
  { question: 'What is the latest patch?', answer: 'Patch 1.3.1, released December 17, 2026. It added the optional Steam Only co-op mode and fixed quest blockers in Summer Memories, Dark Voice and Almost Lovers plus a DLSS fullscreen crash (Official: Steam News Patch 1.3.1).' },
  { question: 'Is Hela a combat game?', answer: 'No. There is no traditional combat and no fall damage. Some creatures can be avoided or distracted, and a few become friends; the game is a relaxed open-world adventure (Official: Windup official FAQ on Steam; Steam store page).' },
  { question: 'What languages does Hela support?', answer: 'Twelve languages: English (with full audio), French, Italian, German, Spanish (Spain), Japanese, Korean, Portuguese (Brazil), Russian, Simplified Chinese, Traditional Chinese and Ukrainian (Official: Steam appdetails; Windup official FAQ on Steam).' },
  { question: 'How is Hela: of Mice & Magic reviewed?', answer: 'On December 24, 2026 the Steam store page showed Mixed (669 reviews), 69% positive. Metacritic showed PC 81, Xbox Series X 78, PS5 75 and Switch 2 71. Review counts change daily (Official: Steam store page snapshot; Metacritic).' },
  { question: 'What are the PC system requirements?', answer: 'Minimum: Windows 10 x64, Intel Core i5-8600K or AMD Ryzen 5 2600, 16 GB RAM, GTX 1060 6 GB or RX 580 8 GB, 15 GB storage. Recommended: Windows 11 x64, Core i7-12700K or Ryzen 7 7800X3D, 16 GB RAM, RTX 3070 or RX 6700 XT (Official: Steam appdetails).' },
  { question: 'Do I need to play the demo first?', answer: 'No. The free Steam demo was a separate, self-contained story; online co-op was not available in the demo, but the full game supports up to four players online (Official: Steam News Demo Trailer Revealed, October 15, 2026).' },
  { question: 'Is this an official site?', answer: 'No. This is an unofficial fan-made guide hub for Hela: of Mice & Magic (Steam appid 3161310) and is not affiliated with Windup or Knights Peak. It covers the Steam build and labels community-only claims (Official: Steam appdetails; site About page).' },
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
