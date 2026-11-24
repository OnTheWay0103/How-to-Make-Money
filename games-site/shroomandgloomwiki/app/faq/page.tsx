import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Shroom and Gloom FAQ — Price, Platforms, Steam Deck',
  description:
    'Shroom and Gloom FAQ: price, platforms, Steam Deck compatibility, demo, multiplayer, Early Access length, healing, character unlocks and the third pathway.',
};

// Every answer is supported by the Steam store page, the Steam appdetails API,
// the Steam Deck compatibility report, or an official Steam announcement.
// Community-only claims are labelled as such. See
// keyword-results/shroomandgloom-sources.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Shroom and Gloom?',
    answer:
      'Shroom and Gloom is a moody first-person roguelike double-deckbuilder developed by Team Lazerbeam and published by Devolver Digital. You maintain a combat deck for fights and a separate explore deck for navigating dungeons, modifying cards and unlocking new weapons and abilities. It launched into Steam Early Access on 10 September 2026.',
  },
  {
    question: 'How much does Shroom and Gloom cost?',
    answer:
      'The US Steam price at the time of writing was $14.99, with no active discount. The China store showed ¥59. The developer says it does not currently plan to change the price between Early Access and full release, so waiting for 1.0 is unlikely to make it cheaper.',
  },
  {
    question: 'What platforms is Shroom and Gloom on?',
    answer:
      'Windows and macOS. Steam does not list Linux as a supported platform. The Mac version has its own minimum and recommended specs, including an Apple M1 Max recommendation for 1080p at 60 FPS on high settings.',
  },
  {
    question: 'Is Shroom and Gloom on PS5, Xbox or Switch?',
    answer:
      'No PlayStation, Xbox or Nintendo version is listed or announced. Steam lists Windows and macOS only, and the public roadmap covers content updates rather than console ports. Any claim of a console release is speculation until the developer announces one.',
  },
  {
    question: 'Does Shroom and Gloom work on Steam Deck?',
    answer:
      'Steam rates it Playable, not Verified. The default controller layout, controller glyphs and performance checks pass, but the compatibility report warns that interface text is not legible on the Deck. The developer says the game already plays great on the Deck and has full Steam Deck verification planned.',
  },
  {
    question: 'Is there multiplayer or co-op?',
    answer:
      'No. Steam lists Shroom and Gloom as Single-player only. The two decks are both controlled by you; they are not a two-player split. No co-op mode appears on the roadmap.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'Yes. A free demo is available as a separate Steam app. It dates back to May 2025 and predates the Early Access build, so it does not include the Facility pathway, the fifth character or the post-launch patches. Whether demo progress carries into the full game is not documented.',
  },
  {
    question: 'How long will Shroom and Gloom be in Early Access?',
    answer:
      'The developer plans an Early Access window of 12 to 24 months. The current build offers two distinct pathways, roughly 300 explore and combat cards per pathway, multiple quests and 14 achievements. A third pathway is planned, with its first act scheduled for the Q2 2027 Infestation update.',
  },
  {
    question: 'How do you heal in Shroom and Gloom?',
    answer:
      'By eating enemies. The official description says you season, skewer or roast foes and then eat them to restore health, and that roasted enemies can be thrown into a pot to cook soups. Community guides report there is no block system, which makes food the main defensive resource.',
  },
  {
    question: 'How do character unlocks work?',
    answer:
      'Quests. The launch post says you earn advanced characters and access to The Facility through quests, and that each of the five characters has unique combat and explore decks plus a base Foresight card. Community trackers list the specific objectives, but the in-game quest panel is the authority because text can change between patches.',
  },
  {
    question: 'Is Shroom and Gloom on Game Pass?',
    answer:
      'It is not listed on Game Pass, and no developer announcement places it on Game Pass, PlayStation Plus or a similar service. That is an absence of announcement rather than a confirmed permanent exclusion.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Shroom and Gloom FAQ</h1>
      <p className="text-gray-400 mb-8">
        Price, platforms, Steam Deck compatibility, demo, multiplayer, Early Access length, healing and
        character unlocks — answered from official sources, with community-only claims labelled.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
      <p className="text-sm text-gray-500 mt-8">
        Still stuck on a run? Start with the{' '}
        <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>, or read the{' '}
        <a href="/guides/platforms-price-guide" className="text-amber-400 hover:underline">full price and platforms guide</a>.
      </p>
    </div>
  );
}
