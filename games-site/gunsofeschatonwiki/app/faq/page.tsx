import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Guns of Eschaton FAQ: Release Date, Price and Platforms',
  description:
    'Guns of Eschaton FAQ answering release date, price, editions, Game Pass, demo, co-op, crossplay, invasions, character creation and review scores.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When does Guns of Eschaton release?',
    answer:
      'It is already out. Steam lists the release date as December 7, 2026, while the publisher press releases, PlayStation Store and Xbox Store give December 8, 2026. Both are official listings, so the one-day gap is a listing convention rather than a delay. Exact regional unlock hours are unconfirmed.',
  },
  {
    question: 'What platforms is Guns of Eschaton on?',
    answer:
      'PC via Steam (Windows 10 64-bit and above), PlayStation 5 and Xbox Series X|S. Steam lists macOS and Linux as unsupported. No PS4, Xbox One or Switch version has been announced as of December 15, 2026.',
  },
  {
    question: 'How much does Guns of Eschaton cost?',
    answer:
      'In the US the standard game is $49.99 on Steam, PS5 and Xbox. Steam showed a 10% launch discount to $44.99 on December 15, 2026. The Pay to Lose Edition is $59.99 on PS5 and $59.99+ on Xbox, or you can buy the Pay to Lose DLC separately for $10.99 on Steam and Xbox. Regional prices outside the US are unconfirmed.',
  },
  {
    question: 'What is the Pay to Lose DLC?',
    answer:
      'It is a $10.99 challenge pack with eight deliberately handicapping items: Tough Customer, Rabid Animal, Lacking Conviction, Blind Faith, Unwelcome Suitor, Grumpy Auntie, The Last Ember and Braggart\'s Hat. The official copy says it offers no advantages and no mercy, so it is aimed at veteran players rather than a first playthrough.',
  },
  {
    question: 'Is there a free demo?',
    answer:
      'Yes. Guns of Eschaton Demo is a free standalone Steam app (appid 5130460) that returned to Steam on December 14, 2026 after a short removal. It is about one hour long, set in the Desert & Canyon of the Dead with Hounds\' Camp and the Eye Angel boss at the end, and it is single-player only. Progress does not carry over to the full game.',
  },
  {
    question: 'Does Guns of Eschaton have co-op and crossplay?',
    answer:
      'It has two-player online co-op and no crossplay: both players must be on the same platform. The Host invites a Guest by password, public matchmaking or platform friends list, and the Guest is summoned at a Campfire. Story progress and key decisions stay with the Host, while the Guest keeps Memories, experience, weapons, talismans, key items, levels, abilities and achievements.',
  },
  {
    question: 'Is there couch co-op or local multiplayer?',
    answer:
      'No. Steam lists online co-op and online PvP but not Shared/Split Screen, and the official posts describe joining through online friends lists, passwords or matchmaking. Couch co-op is not supported as of December 15, 2026; a future local mode is unconfirmed.',
  },
  {
    question: 'How do invasions work, and can I turn them off?',
    answer:
      'Invasions are online PvP and are on by default. You can turn them off in Multiplayer → General → Allow Invasions; in co-op the Host\'s setting applies. In solo play, invasions only happen while the Buffalo-Grip Pills effect is active with Multiplayer and Allow Invasions both on. The official launch data said about 3.6% of players had been invaded and more than 80% of co-op players had never met an invader.',
  },
  {
    question: 'Is there character creation or appearance customization?',
    answer:
      'Official store pages do not describe a free appearance creator as of December 15, 2026, so face and body customization is unconfirmed. The Steam Character Customization tag refers to build choices: active and passive abilities, custom bullets, talismans, armor, consumables, 20+ weapons and the powers of three sacramental paths. Community guides name six Hounds archetypes, but those names are community-reported.',
  },
  {
    question: 'What weapons and bullet types are confirmed?',
    answer:
      'Official sources confirm more than 20 weapons built around 19th-century firearms, each with its own character, plus custom bullets, a revolver cylinder treated as a row of consumables, Mercy Bullet and Silver Bullet. Official patch notes name Colt, Red Dog, Quicksilver, Bèt Chenné, Slow Anger, Dynamite Bundle, Dynamite Stack, Demon Knife and Whistle. A full weapon roster, damage numbers and a complete ammo list are not published officially; community-listed types are unconfirmed.',
  },
  {
    question: 'Is Guns of Eschaton on Game Pass, and is there a physical disc?',
    answer:
      'Guns of Eschaton is not listed as an Xbox Game Pass title as of December 15, 2026. The Xbox Store note about an eligible Game Pass plan is the subscription needed for console online multiplayer, not Game Pass inclusion. No physical disc edition has been announced; the game is sold digitally on Steam, PlayStation Store and Xbox Store.',
  },
  {
    question: 'What are the review scores and how long is the game?',
    answer:
      'On December 15, 2026, Metacritic listed 76 for PC from 16 critic reviews and 71 for PS5 from 9 critic reviews, and Steam user reviews were Mostly Positive at 73% of 597 reviews. No official playtime is published on the store pages; third-party reviews report roughly 20 to 30 hours for the main campaign, but that figure is community/editorial and unconfirmed.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, demo, co-op, crossplay, invasions, character creation and review scores — answered from official and labelled sources checked December 15, 2026.
      </p>
      <FAQ items={FAQ_ITEMS} />
      <div className="mt-10 pt-6 border-t border-[#1d3038] text-xs text-gray-500 space-y-1">
        <p>
          Sources: Steam store and appdetails for appid 3734220, Steam News official announcements for appid 3734220 (December 7–14, 2026), Steam Demo app 5130460, Steam Pay to Lose DLC app 4876450, 4Divinity product page and press releases, PlayStation Store concept 10016017, Xbox Store 9NC7Z1Z6HW8R, Metacritic.
        </p>
        <p>
          Full guides: <a href="/guides/release-date-platforms" className="text-amber-400 hover:underline">release date and platforms</a>,{' '}
          <a href="/guides/price-editions-dlc" className="text-amber-400 hover:underline">price, editions and DLC</a>,{' '}
          <a href="/guides/demo-guide" className="text-amber-400 hover:underline">demo guide</a>,{' '}
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>,{' '}
          <a href="/guides/weapons-bullets-guide" className="text-amber-400 hover:underline">weapons and bullets</a>,{' '}
          <a href="/guides/hounds-builds" className="text-amber-400 hover:underline">Hounds and builds</a>,{' '}
          <a href="/guides/coop-crossplay" className="text-amber-400 hover:underline">co-op and crossplay</a> and{' '}
          <a href="/guides/review-roundup" className="text-amber-400 hover:underline">review roundup</a>.
        </p>
      </div>
    </div>
  );
}
