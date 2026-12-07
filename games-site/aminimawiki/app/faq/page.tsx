import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Am I Nima FAQ: Release Date, Price and Platforms',
  description:
    'Am I Nima FAQ — release date, price, platforms, demo length, playtime, endings, multiplayer, engine and the questions that come up before buying.',
};

// 4–10 verified Q&As. Answers are kept short here; the long-form, sourced
// versions live in the guide pages (aminima-faq, aminima-endings, etc.).
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Am I Nima release?',
    answer:
      'Am I Nima released on 27 November 2026 on Steam for PC. It is the debut title from HO! Games, developed with publishing support from Outersloth.',
  },
  {
    question: 'How much does Am I Nima cost?',
    answer:
      'The regular price is $17.99 USD. A 10% launch discount brings it to about $16.19 through 11 December 2026. The soundtrack is sold separately for around $5.00, and there is no paid DLC or in-game currency.',
  },
  {
    question: 'What platforms is it on?',
    answer:
      'It is on PC via Steam, with Windows and macOS support, and it is Steam Deck Playable. There is no confirmed PlayStation, Xbox or Switch version at the time of writing — treat console claims as unconfirmed.',
  },
  {
    question: 'Is there a free demo?',
    answer:
      'Yes. A free demo exists as a separate Steam app. It covers roughly the first day and a half, ends at the fossil test, runs about 30 to 70 minutes, and progress does not carry into the retail game.',
  },
  {
    question: 'How long is the full game?',
    answer:
      'A first playthrough is about two hours. Tracking sites put the main story plus extras at roughly 4.3 hours and full completion at about 9 hours, because the game is built around replaying loops and seeing multiple endings.',
  },
  {
    question: 'How many endings are there?',
    answer:
      'Most guides report eleven endings: four defiance, two obedience, four memory, and one secret lab ending. Some sources say seven and one outlet has claimed thirteen, so we treat eleven as the community consensus and note the conflict.',
  },
  {
    question: 'Does it have multiplayer or co-op?',
    answer:
      'No. Am I Nima is a single-player narrative game with no co-op, online multiplayer or PvP. The Steam page lists single-player and Family Sharing, not multiplayer.',
  },
  {
    question: 'Is there a gift-code or redeem-code system?',
    answer:
      'No. It is a buy-to-play single-player game with no redeem codes. The "codes" people search for are puzzle answers: the bedroom cabinet code POND and the basement keypad code 44416664.',
  },
  {
    question: 'What engine does Am I Nima use?',
    answer:
      'It is built in Unity. The launch trailer appeared in Unity\'s MadeWithUnity campaign, and the modding scene uses BepInEx, a Unity-specific framework. There is no indication of Godot or Unreal.',
  },
  {
    question: 'Does it have content warnings?',
    answer:
      'Yes. The story deals with child abuse, emotional manipulation, self-harm, suicidal thoughts, violence, derealization and amnesia. The horror is psychological rather than gore-driven; check the full warnings before playing if those themes are difficult for you.',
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
