import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Meltdown Crew FAQ: Price, Release Date and Platforms',
  description:
    "Meltdown Crew price, release date and platforms: out December 10, 2026 for $7.99 on Windows PC, demo status, requirements, and PS5 or Xbox questions answered.",
};

// Facts checked 2027-01-01 against the Steam store page and appdetails API
// (appid 4824220), the Steam News feed (8 posts, 2026-06-17 to 2026-12-15),
// the developer's Steam Community announcements and the official site
// meltdowncrew.com. Anything the official sources do not settle is marked
// [Unconfirmed] in the answer.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Meltdown Crew release?',
    answer:
      'Meltdown Crew released on December 10, 2026 on Steam for Windows PC. It is the first full release from developer and publisher Duhndal, who had previously run playtests and a demo during Steam Next Fest in October 2026.',
  },
  {
    question: 'How much does Meltdown Crew cost?',
    answer:
      'It costs $7.99 USD on Steam (checked January 1, 2027, no discount). A separate optional DLC, the Meltdown Crew - Supporter Pack, is $2.99. There is no free-to-play version.',
  },
  {
    question: 'Is Meltdown Crew on PS5 or Xbox?',
    answer:
      'No console version has been announced. The Steam page lists Windows only (no Mac or Linux). A Steam Community thread asking about PS5 and cross-play has a developer reply, but no release plans are posted; treat any console version as [Unconfirmed].',
  },
  {
    question: 'How many players can play Meltdown Crew?',
    answer:
      'Up to 6 players in online co-op: "You and up to 5 friends have to prevent a total meltdown while producing as much power as possible." Single-player is also supported, and the game is listed with Single-player, Multi-player, Co-op and Online Co-op on Steam.',
  },
  {
    question: 'Is there a Meltdown Crew demo?',
    answer:
      'A demo ran during Steam Next Fest (October 19-26, 2026) and was used as the playtest build. The August 2026 announcement shows the demo during Next Fest; whether the demo is still downloadable after the December 10, 2026 release is [Unconfirmed] - check the Steam store page\'s demo button.',
  },
  {
    question: 'Does Meltdown Crew have cross-play or private lobbies?',
    answer:
      'Invite codes were added on December 14, 2026 so players can join a lobby without adding each other on Steam. Cross-play between different storefronts is [Unconfirmed]; the official notes only mention Steam lobbies and "minor networking improvements".',
  },
  {
    question: 'What are the system requirements?',
    answer:
      'Minimum: Windows 10 or 11 (64-bit), Intel Core i3-4130 / AMD FX-6300, 8 GB RAM, NVIDIA GTX 750 Ti / AMD Radeon R7 260X, DirectX 11, 1 GB storage. Recommended: Intel Core i5-8400 / AMD Ryzen 5 2600, 16 GB RAM, NVIDIA GTX 1660 / AMD RX 590, and a microphone for in-game voice chat.',
  },
  {
    question: 'Does Meltdown Crew support mods or a workshop?',
    answer:
      'No Steam Workshop integration is listed on the Steam page (checked January 1, 2027). The "meltdown crew mods" search term mostly points to unrelated games; there is no official mod support announcement in the Steam News feed.',
  },
  {
    question: 'How many shifts are in a run?',
    answer:
      'Community reviews describe a 30-day calendar, with each day being one shift (checked January 1, 2027). The developers have not published a total in official text, so treat 30 days as [Community]. Freeplay Mode added on December 14, 2026 removes the shift demands for sandbox play.',
  },
  {
    question: 'Are there Meltdown Crew codes or a keypad code?',
    answer:
      'There are no redeemable promo codes. The "codes" players search for are the in-game door keypad codes, including a secret door code. Those are puzzle answers found in the facility, not free items; see the door codes guide for what is officially confirmed.',
  },
  {
    question: 'What languages does Meltdown Crew support?',
    answer:
      'Thirteen languages: English (full audio), French, Italian, German, Spanish - Spain, Czech, Polish, Portuguese - Brazil, Russian, Turkish, Danish, Simplified Chinese and Traditional Chinese. Simplified and Traditional Chinese were added in the December 12, 2026 update.',
  },
  {
    question: 'Can you play Meltdown Crew solo?',
    answer:
      'Yes. The Steam page lists Single-player alongside Co-op and Online Co-op, and the December 11, 2026 patch increased the time available to insert rods in singleplayer and stopped phones from being hidden in singleplayer. Playing alone is harder because you cover the control room and the reactor yourself.',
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
