import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Electoral Carnage FAQ — Quick Answers',
  description:
    'Quick Electoral Carnage answers: free-to-play status, platforms, release date, online and co-op support, roster size, DLC and system requirements.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Is Electoral Carnage free?',
    answer:
      'Yes. Steam lists it as Free To Play and there is no purchase price for the base game. Three fighters — Nixon, Harrison and Reagan — are paid DLC sold separately; every other character is free. The developer states that "the main game will always be free" and that the majority of the roster will stay free. Source: Steam store page, accessed 16 November 2026.',
  },
  {
    question: 'What platforms is Electoral Carnage on?',
    answer:
      'Windows and macOS. Steam lists both platforms and marks Linux as unsupported. The macOS build arrived with the June 2026 rollback update. There is no console or mobile version and no announcement of one, so crossplay is not applicable. On Steam Deck, Valve rates the game Playable, not Verified. Source: Steam appdetails and Deck compatibility report, 16 November 2026.',
  },
  {
    question: 'When did Electoral Carnage release?',
    answer:
      'Steam lists the release date as 13 July 2026, which is the Early Access launch. A public demo ran through 2025 with regular patches, so you will see 2025 dates on posts about Lincoln and Biden — those were pre-release updates. The store estimates the Early Access period at about one year. Source: Steam store page, 16 November 2026.',
  },
  {
    question: 'Does Electoral Carnage have online multiplayer?',
    answer:
      'Yes. Online launched in March 2026 with public lobbies and private matches, and rollback netcode was added in June 2026. The developer still describes online as "very much a work in progress". No ranked mode, skill rating or ping display is documented, so treat claims about ranked play as unconfirmed. Source: Steam announcements, 9 March 2026 and 20 June 2026.',
  },
  {
    question: 'Is there co-op or split-screen?',
    answer:
      'There is no co-op mode. Every multiplayer category on the store is PvP, including shared and split-screen PvP, and there is no Co-op tag. Two players can share one PC via two controllers or one keyboard, and Steam Remote Play Together lets a friend join a local session. A single-player story mode is planned for the full release but is not in the current build. Source: Steam store page, 16 November 2026.',
  },
  {
    question: 'How many characters are in Electoral Carnage?',
    answer:
      'Thirteen as of 16 November 2026: ten free fighters plus the DLC characters Nixon, Harrison and Reagan. The developer\'s stated goal for the finished roster is "20 free and 10 dlc characters", and FDR is confirmed as the next paid fighter. Source: Steam announcements, 20 June 2026 and 11 November 2026.',
  },
  {
    question: 'Are there Electoral Carnage codes?',
    answer:
      'No. The game has no code redemption system and no official post has published a code. The only code-adjacent thing is the developer\'s Patreon, which offers early access to taunts and Discord perks rather than in-game codes. DLC fighters are bought through Steam, not unlocked with a code. Source: Steam store page and announcements, accessed 16 November 2026.',
  },
  {
    question: 'What are the Electoral Carnage system requirements?',
    answer:
      'Windows 7 or newer with an Intel Core i5-3210, 4 GB RAM, Intel HD Graphics 4000 and 500 MB of storage. On macOS: High Sierra 10.13 or newer, an Intel Core i5, 4 GB RAM, Metal-capable graphics and 500 MB of storage. A 2D fighting game with integrated-graphics minimums — almost any PC from the last decade qualifies. Source: Steam store page, 16 November 2026.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer support, and the questions that come up before installing — answered from official sources.
      </p>
      <FAQ items={FAQ_ITEMS} />
      <p className="text-xs text-gray-500 mt-8 leading-relaxed">
        Every answer above is drawn from the Steam store page, Steam appdetails API and the developer&apos;s Steam
        announcements, all accessed on 16 November 2026. Longer answers, including the roster and update history, are in
        the <a href="/guides/electoralcarnage-faq" className="text-amber-400 hover:underline">full FAQ guide</a>.
      </p>
    </div>
  );
}
