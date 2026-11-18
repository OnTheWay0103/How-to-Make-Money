import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Breathedge 2 FAQ: Release, Price and Platforms',
  description:
    'Breathedge 2 FAQ answered from official sources: release date, Early Access length, price, platforms, co-op, demo status, languages and Steam Deck.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Breathedge 2 come out and is it finished?',
    answer:
      'It launched into Steam Early Access on 31 August 2026 at 3:00 PM UTC and it is not finished. The official Q&A says the build includes the first major story chapter and a large area, the story is not complete, and parts of the world are still inaccessible. Early Access is expected to last roughly 16–20 months, with version 1.0 on the official roadmap in 2028.',
  },
  {
    question: 'How much does Breathedge 2 cost?',
    answer:
      'USD 19.99 on Steam in the United States; regional pricing varies (CNY 77.00 in the Chinese store). The official Q&A says the price will increase by full release and will most likely rise gradually as major updates are released, with the launch price being the lowest the game will have.',
  },
  {
    question: 'Does Breathedge 2 have multiplayer or co-op?',
    answer:
      'No. The Steam categories list Single-player and do not list Multi-player or Co-op. There is no official mention of mod support or a future multiplayer mode, and the roadmap covers story, vehicles, a ship, planetary gameplay, building, minigames and warp travel instead.',
  },
  {
    question: 'What platforms is Breathedge 2 on?',
    answer:
      'Officially, Windows PC via Steam. The store listing flags Windows true and macOS/Linux false, and the system requirements are Windows 10/11 with DirectX 11 and 15 GB of storage. PlayStation and Xbox versions were reported as planned by launch coverage, and an Epic Games Store release was also reported, but we could not verify either on an official store page — treat them as unconfirmed.',
  },
  {
    question: 'Is there a demo I can play?',
    answer:
      'No. Breathedge 2 had a Steam Next Fest demo in 2025, and the official demo results post states the demo is over and no longer available. The store listing has no demo entry, so any current "demo download" is not official.',
  },
  {
    question: 'How long is Breathedge 2?',
    answer:
      'The official roadmap estimates around ten hours for the playable story section in Early Access. No official source publishes a total playtime for the finished game, and the roadmap shows final story chapters arriving in the 2028 version 1.0 release.',
  },
  {
    question: 'Is base building in the game yet?',
    answer:
      'Not yet. Building appears in the official roadmap under 2027 Q3–Q4, alongside planetary gameplay, minigames and warp travel. The April 2026 design post had already warned that base upgrades might not make it into Early Access immediately.',
  },
  {
    question: 'Does Breathedge 2 run on Steam Deck?',
    answer:
      'The developer has patched specifically for Steam Deck — 0.8.9 improved Steam Deck optimization and 0.8.10 fixed Steam Deck UI buttons that required the right trackpad — but Valve\'s official compatibility rating is not something we could verify, so treat it as playable but unrated.',
  },
  {
    question: 'Is there a Breathedge 2 demo code or locker code list?',
    answer:
      'No. The game is a buy-to-play single-player title at USD 19.99 with no redemption system, and no official post mentions a keypad, combination lock or numeric code. Access in Breathedge 2 is gated by tools (crowbar, Twister, cutter, screwdriver) and by quest items, not by codes.',
  },
  {
    question: 'What languages and controller support does it have?',
    answer:
      'Thirteen languages: English, Russian, French, German, Spanish (Spain), Japanese, Korean, Polish, Portuguese (Brazil), Simplified Chinese, Turkish, Ukrainian and Spanish (Latin America), with full audio in English and Russian. The Steam listing advertises full controller support, including DualShock and DualSense.',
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
