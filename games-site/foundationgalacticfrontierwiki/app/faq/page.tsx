import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Foundation: Galactic Frontier FAQ: Platforms & Crossplay',
  description:
    "Foundation: Galactic Frontier FAQ — release date, platforms, crossplay and shared progression, free-to-play status, Steam, and whether there is a console version.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "When did Foundation: Galactic Frontier release?",
    answer:
      "The game launched globally on October 21, 2025 across mobile and PC, and it is free-to-play. The Steam store version is listed as app 4223760 with its own storefront release date of November 5, 2026. Progression is shared across platforms, so the account is the same whichever storefront you install from.",
  },
  {
    question: "What platforms is Foundation: Galactic Frontier on?",
    answer:
      "Windows, macOS, iOS and Android, according to FunPlus's official FAQ. There is no announced PlayStation 5, Xbox or Nintendo Switch version. You can download from the Apple App Store, Google Play, the official PC client, or Steam.",
  },
  {
    question: "Is Foundation: Galactic Frontier crossplay?",
    answer:
      "Yes. The official FAQ states the game supports cross-platform play and shared progression, so your account follows you between devices. To move between PC, Android and iOS safely, link your account via Settings → Account Center before switching, because playing as a guest risks losing progress.",
  },
  {
    question: "Is Foundation: Galactic Frontier free-to-play?",
    answer:
      "Yes. All core gameplay and story are free, and optional in-app purchases cover cosmetics, progression boosts, and faster access to some champions or ships. Spending buys time, not a different game, but six of the nine Legendary champions are behind purchases or paid events.",
  },
  {
    question: "Can you play Foundation: Galactic Frontier on PS5 or Xbox?",
    answer:
      "No. The official platform list is Windows, macOS, iOS and Android only. No console version has been announced. Searches for a PS5 version reflect people asking the question, not a confirmed port, so do not buy a console expecting this game on it yet.",
  },
  {
    question: "Does Foundation: Galactic Frontier have multiplayer or co-op?",
    answer:
      "The multiplayer is guild-based. You join a Commerce Guild alliance to share trade routes, fight port wars and take part in guild events. Port wars are declared by guild leadership and won by the fleet that lands the final blow to the port's Fortress within a one-hour assault window.",
  },
  {
    question: "Is it on Steam?",
    answer:
      "Yes, it is on Steam as app 4223760. Some players prefer Steam over the standalone FunPlus PC client for install and launch. Because progression is shared, your Steam install and your mobile account use the same progress once linked.",
  },
  {
    question: "Does it work on Steam Deck?",
    answer:
      "Steam Deck compatibility has not been officially confirmed. The game runs on Windows and macOS, but that does not guarantee Deck-verified status. Check the Steam store's Deck compatibility badge before buying specifically for handheld play.",
  },
  {
    question: "Who develops it, and what is it based on?",
    answer:
      "It is developed by FunPlus and officially licensed from Isaac Asimov's Foundation novels, in collaboration with the Apple TV+ series and Skydance. The game blends space fleet strategy with third-person, three-champion ground combat, set among the Galactic Empire, the Foundation, and hostile pirates and rebels.",
  },
  {
    question: "What is the game actually about?",
    answer:
      "You play an Interstellar Trader running a mothership and fleet in a galaxy split between the Galactic Empire and the Foundation. The space layer is fleet combat and mothership management built on Beam, Kinetic and Ion weapon types; the ground layer is a three-champion squad in third-person tactical combat; the social layer is guild trade and port control.",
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
