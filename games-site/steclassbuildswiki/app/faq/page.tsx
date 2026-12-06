import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Starship Troopers: Extermination FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'How many classes are in Starship Troopers: Extermination?',
    answer:
      'The current roster has six: Ranger, Sniper, Demolisher, Guardian, Engineer and Medic. Older guides may still mention Hunter, Bastion or Operator; those are not the current six-class roster. (Official class feature; STE Wiki, Update 13, checked 2026-12-06.)',
  },
  {
    question: 'Are Hunter, Bastion and Operator still playable classes?',
    answer:
      'They appear in older material. The current official roster is the six-class set above, so check the live class screen before following any build that uses the old names. (STE Wiki, Update 13.)',
  },
  {
    question: 'Do class builds depend on progression?',
    answer:
      'Yes. Classes have their own progression and equipment unlocks, so an endgame screenshot is not a first-deployment build. Use the role checklist on each class page, then confirm what you have unlocked in the live class screen. (Official class feature; STE Wiki, Update 13.)',
  },
  {
    question: 'Is there a best class in Starship Troopers: Extermination?',
    answer:
      'There is no universal best class. The game does not publish a numerical damage ranking; pick by the squad job and the mode. Our Class Priority page ranks ease and squad value for a new player, not damage.',
  },
  {
    question: 'What is Update 13?',
    answer:
      'Update 13 is the current version reference used across this site (checked 2026-12-06). It includes the six-class roster and the Camp Rasczak Horde Defence Training / Shooting Range onboarding. Patch details can change; check the live client.',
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
