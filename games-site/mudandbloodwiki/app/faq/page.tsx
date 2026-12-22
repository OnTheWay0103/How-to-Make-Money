import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: "Mud and Blood FAQ: Release, Price, Mods and Co-op",
  description:
    "Mud and Blood FAQ answering release date, price, platforms, PC specs, demo, multiplayer and co-op, mods, cheats, ribbons and the Flash series question.",
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "When did Mud and Blood release?",
    answer:
      "Mud and Blood left Steam Early Access with version 1.0 on December 21, 2026. Early Access began on November 30, 2021. It is developed and published by urbgames, the solo developer urb, and it is listed for Windows only (Official: Steam appdetails and store page).",
  },
  {
    question: "How much does Mud and Blood cost?",
    answer:
      "The US list price is $12.99, with no discount shown in the Steam appdetails API on December 23, 2026. Coverage lists GBP 10.29 and EUR 10.79, and a community guide lists CNY 43.00. There is no season pass or microtransaction store in the store data checked (Official: Steam appdetails; Community: iGAMEMag, WarpNav).",
  },
  {
    question: "What platforms is Mud and Blood on?",
    answer:
      "Steam lists Windows only: macOS and Linux are both false in the appdetails data. No PlayStation, Xbox, Switch or mobile version has been announced. The game is English-only with full audio support, and Steam lists Single-player and Family Sharing as its categories (Official: Steam appdetails).",
  },
  {
    question: "What are the PC system requirements?",
    answer:
      "Minimum: Windows 7, i5 series or equivalent, 1 GB RAM, 700 GeForce series or equivalent, DirectX 10 and 1 GB storage, with 16:9 required for full screen. Recommended: Windows 10, i7 series or equivalent, 2 GB RAM, 900/10x GeForce series and 1080p 16:9 (Official: Steam appdetails).",
  },
  {
    question: "Is there a free demo?",
    answer:
      "Yes. Steam appdetails lists a demo as appid 1726680. Steam News shows the demo was updated to version 0.4.8a on January 10, 2025. Whether the demo has been updated to the full 1.0 build is [Unconfirmed] as of December 23, 2026 (Official: Steam appdetails; Steam News, Jan 10, 2025).",
  },
  {
    question: "Does Mud and Blood have multiplayer or co-op?",
    answer:
      "No official multiplayer or co-op is listed: Steam categories are Single-player and Family Sharing only. A community three-player co-op mod by HappiCroco adds an 18-sector co-op campaign and a Classic co-op mode, but it needs the free QuarterMaster mod manager, and modded runs disable Steam achievements and leaderboards (Official: Steam appdetails; Steam News 1.0, Dec 22, 2026).",
  },
  {
    question: "What game modes are in Mud and Blood 1.0?",
    answer:
      "The main menu goes straight into four modes: Campaign, Classic, Mazocore and Trench. Campaign runs from D-Day toward Berlin with patrols and Letters Home. Classic is endless wave defence. Trench is large-scale trench warfare with unit cards and weekly commanders. Mazocore is a six-man, 400-mile hardcore run added in 1.0 (Official: Steam News 1.0, Dec 22, 2026).",
  },
  {
    question: "Does Mud and Blood have codes, cheats or console commands?",
    answer:
      "No official cheat codes, console commands or developer cheat menu are documented in the Steam store page, patch notes or achievements page checked on December 23, 2026. There are no redemption codes either, because Mud and Blood is a paid buy-to-play game. Third-party trainers and Cheat Engine are not official and are [Unconfirmed] (Official: Steam store page and Steam News).",
  },
  {
    question: "How many achievements does Mud and Blood have?",
    answer:
      "Steam lists 16 achievements: 15 visible and 1 hidden, with 7 rare. Examples include Beach Day at 69.1 percent, Classic Novice at 33.7 percent, Officer Club for reaching wave 100 at 16.3 percent, Victory Day at 2.2 percent and Chunky Salsa at 0.1 percent. The hidden achievement is identified by community guides as Airborne Challenge (Official: Steam achievements page; Community: WarpNav).",
  },
  {
    question: "Does Mud and Blood have ribbons and medals?",
    answer:
      "Yes. The store page lists campaign stars and ribbons, and the 1.0 notes say Career shows how close you are to missing ribbons. Official patch notes name the Remembrance, Moongrave, Santa, Guerrilla Warfare, Discipline and Siege ribbons plus the Counterattack Commendation. A complete Steam 1.0 ribbon list has not been published, so the community total of about 86 is [Community] (Official: Steam store page and Steam News).",
  },
  {
    question: "How is Mud and Blood reviewed?",
    answer:
      "On December 23, 2026 the Steam store page showed 86 percent of 875 user reviews positive, with the Very Positive label. Steam appdetails reported 875 total recommendations. Review counts change daily, so treat this as a snapshot of the 1.0 release window (Official: Steam store page and appdetails).",
  },
  {
    question: "Is Mud and Blood related to the Flash games?",
    answer:
      "Yes. The store page says the original was a Flash game made by urb in Afghanistan and that the series has been built with community input for over 16 years. The 1.0 notes mention Flash-era Recon players and the Remembrance ribbon from MnB2, and the No Mercy patch cites Mud and Blood 1 as a WWI inspiration. This site covers the Steam 1.0 build, appid 1391530 (Official: Steam store page and Steam News).",
  },
  {
    question: "What is Mazocore mode?",
    answer:
      "Mazocore is the new 1.0 mode: six soldiers start on Hardcore D-Day and march more than 400 miles to Germany, about 85 miles of continuous combat. Each sector has three hidden battle conditions revealed by intel papers or the radioman, a day and night cycle lasts 32 minutes, and the mode has its own save with a 90-second autosave (Official: Steam News 1.0, Dec 22, 2026).",
  },
  {
    question: "Does Mud and Blood support mods?",
    answer:
      "Yes. The 1.0 notes list 14 community mods in the QuarterMaster catalogue and add a Mods button to the main menu. QuarterMaster is a free Windows mod manager; players install mods, launch the game through it, and keep separate saves. Steam achievements and leaderboard submissions are disabled for modded runs (Official: Steam News 1.0, Dec 22, 2026).",
  },
  {
    question: "Is this the official Mud and Blood website?",
    answer:
      "No. This is an unofficial fan-made guide hub for the Steam game Mud and Blood, appid 1391530, developed and published by urbgames. It is not affiliated with or endorsed by urbgames. The official store link and developer updates are on Steam, and the website field in the Steam data is mudandblood.net (Official: Steam appdetails).",
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer and co-op, mods, cheats, ribbons, achievements and the Flash series question — answered from official sources and labelled where only the community supports a claim.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
