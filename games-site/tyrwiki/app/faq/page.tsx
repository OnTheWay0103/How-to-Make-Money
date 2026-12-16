import type { Metadata } from 'next';
import Link from 'next/link';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Tyr FAQ — Release Date, Price, Platforms and Multiplayer',
  description:
    "Tyr FAQ: release date, free-to-play price, Founder's Pack, Windows specs, Steam Deck status, Ranked rules, tank roster and the December 17 Ignite Update.",
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Tyr release?',
    answer:
      'Tyr entered Early Access on Steam on September 2, 2026 (Steam appdetails release_date). The August 27, 2026 announcement says the current plan is for Early Access to last about 12 months, but no specific full release date has been announced yet. See the release date and platforms guide for details.',
  },
  {
    question: 'Is Tyr free to play?',
    answer:
      'Yes. The Steam appdetails API returns is_free: true, and Stoke Games describes Tyr as free to play. The only paid listing on Steam as of December 16, 2026 is the optional Tyr Founder\'s Pack cosmetic bundle.',
  },
  {
    question: "How much is the Tyr Founder's Pack and what does it include?",
    answer:
      "The Tyr Founder's Pack (Steam DLC 4812130) costs $14.99 USD and released on September 2, 2026. The August 27, 2026 announcement lists its contents as 3,000 Gold, an exclusive Founder title and an exclusive Golden Founder charm. The pack is optional and is intended as a temporary Early Access purchase.",
  },
  {
    question: 'Is Tyr pay-to-win?',
    answer:
      'No, according to Stoke Games. The September 2, 2026 launch post says Tyr has no pay-to-win elements, does not sell premium ammunition or premium consumables, has no Battlepass, and does not sell tanks or lock playable content behind money. Gold is spent on cosmetics.',
  },
  {
    question: 'What platforms is Tyr on? Is it on PS5 or Xbox?',
    answer:
      'Tyr is on Steam for Windows only. Steam lists windows: true, mac: false and linux: false, and no PlayStation, Xbox or other console version has been announced in the official news feed as of December 16, 2026.',
  },
  {
    question: 'What are the PC system requirements for Tyr?',
    answer:
      'Minimum: Windows 10/11 64-bit, Intel Core i7-8700K or AMD Ryzen 5 5600X, 8 GB RAM, NVIDIA GeForce GTX 1070 or Radeon RX 580, DirectX 12, broadband internet and 4 GB storage. Recommended: 16 GB RAM with a GeForce RTX 2060 or Radeon RX 5600 XT and the same processor and OS.',
  },
  {
    question: 'Is Tyr Steam Deck compatible?',
    answer:
      'Steam rates Tyr as Playable (resolved_category 2), not Verified. The compatibility report warns that the default controller configuration is not fully functional, controller glyphs do not match the Deck device, text input does not automatically open the keyboard, and some interface text is not legible.',
  },
  {
    question: 'Does Tyr have codes or cheats?',
    answer:
      'There are no official redemption codes or cheat codes for this game. Search terms such as "tyr cup codes roblox", "tyr athlete codes" or "tyr shoes discount code" refer to other products and characters, not the Stoke Games tank shooter.',
  },
  {
    question: 'How many tanks does Tyr have?',
    answer:
      'Official announcements up to December 16, 2026 name 16 core tanks, three Alpha Program vehicles (Seeker, Terrapin and Fuse) and one more Alpha addition coming with the Ignite Update (Pyre). Stoke Games has not published an official total count or full class table, so see the Tyr tank list for the full breakdown with dates and sources.',
  },
  {
    question: 'Is Tyr multiplayer?',
    answer:
      'Yes. Tyr is an online multiplayer tank shooter: Steam lists Multi-player, PvP and Online PvP categories. The Standard queue supports squads of up to eight players, and Ranked Solo/Duos, Ranked Teams and Custom Games are available.',
  },
  {
    question: 'Does Tyr have ranked play?',
    answer:
      'Yes. Ranked Solo/Duos and Ranked Teams require at least two tanks at level 20, only level 20 tanks can be played in Ranked, and Alpha Program tanks are excluded. Ranked Pre-Season 1 began on October 22, 2026, and a new season starts with the Ignite Update on December 17, 2026.',
  },
  {
    question: 'What languages does Tyr support?',
    answer:
      'Steam lists English (full audio support), German, French, Polish, Portuguese (Brazil), Russian and Spanish (Latin America). The December 3, 2026 patch added five of those languages: Latin American Spanish, French, Polish, Portuguese and Russian.',
  },
  {
    question: 'What is the Tyr Ignite Update?',
    answer:
      'The Ignite Update is Tyr\'s next major patch, scheduled for December 17, 2026. Stoke Games says it adds the Expanse map, Pyre to the Alpha Program, Salute Banners and a holiday event, graduates Fuse from the Alpha Program, and starts a new Ranked season. A mid-month balance patch follows in January 2027.',
  },
  {
    question: 'Is Tyr worth playing, and how are the reviews?',
    answer:
      'On December 16, 2026 the Steam store page showed a Very Positive review summary across 4,292 user reviews. The September 10, 2026 developer update said Early Access launch reached 3,000 to 4,000 concurrent players, above an internal target of 1,000. Tyr is in Early Access, so expect regular balance patches.',
  },
];

const SOURCE_LINKS = [
  {
    label: 'Steam store page and appdetails API for Tyr (appid 2445260)',
    href: 'https://store.steampowered.com/app/2445260/Tyr/',
  },
  {
    label: 'Steam News feed for Tyr (official announcements through December 10, 2026)',
    href: 'https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2445260&count=60&maxlength=0&format=json',
  },
  {
    label: "Steam appdetails for DLC 4812130 Tyr Founder's Pack",
    href: 'https://store.steampowered.com/api/appdetails?appids=4812130&l=english&cc=us',
  },
  {
    label: 'Steam Deck compatibility report for appid 2445260',
    href: 'https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=2445260',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer support, and the questions that come up before playing — answered from official sources.
      </p>
      <FAQ items={FAQ_ITEMS} />

      <section className="mt-12">
        <h2 className="text-xl font-bold text-white mb-3">Read More</h2>
        <ul className="text-sm text-gray-400 space-y-1 list-disc pl-5">
          <li><Link href="/guides/release-date-platforms" className="text-cyan-400 hover:underline">Tyr release date, price, platforms and PC specs</Link></li>
          <li><Link href="/guides/updates-patch-notes" className="text-cyan-400 hover:underline">Tyr updates and patch notes history</Link></li>
          <li><Link href="/guides/beginner-guide" className="text-cyan-400 hover:underline">Tyr beginner guide</Link></li>
          <li><Link href="/guides/tanks-list" className="text-cyan-400 hover:underline">Tyr tank list</Link></li>
          <li><Link href="/guides/armor-penetration-guide" className="text-cyan-400 hover:underline">Tyr armor and penetration guide</Link></li>
          <li><Link href="/guides/spotting-camouflage-guide" className="text-cyan-400 hover:underline">Tyr spotting and camouflage guide</Link></li>
          <li><Link href="/guides/builds-shells-components-guide" className="text-cyan-400 hover:underline">Tyr builds, shells and components guide</Link></li>
          <li><Link href="/guides/ranked-multiplayer-guide" className="text-cyan-400 hover:underline">Tyr ranked and multiplayer guide</Link></li>
          <li><Link href="/guides/ikarus-guide" className="text-cyan-400 hover:underline">Tyr Ikarus guide</Link></li>
        </ul>
      </section>

      <section className="mt-10 border-t border-[#1d3038] pt-6">
        <h2 className="text-xl font-bold text-white mb-3">Sources</h2>
        <ul className="text-xs text-gray-500 space-y-1 list-disc pl-5">
          {SOURCE_LINKS.map((s) => (
            <li key={s.href}>
              {s.label} — <a href={s.href} className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer">{s.href}</a> (checked 2026-12-16)
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
