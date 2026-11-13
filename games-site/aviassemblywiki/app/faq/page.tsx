import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Aviassembly FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Aviassembly leave Early Access?',
    answer:
      'Aviassembly was fully released on 12 November 2026 at 14:00 UTC, after about 18 months in Early Access (it entered Early Access on 11 April 2025). The developer has said the launch update is likely the last major update, with later patches limited to fixes.',
  },
  {
    question: 'How much does Aviassembly cost?',
    answer:
      'The base price is ¥42.00. The 1.0 launch discount is 30% (¥29.40) and runs until 19 November 2026. The developer confirmed the base price itself would not change for launch.',
  },
  {
    question: 'Which platforms can run Aviassembly?',
    answer:
      'It is a Windows-only Steam release. Minimum requirements are Windows 10 64-bit, an Intel Core i5-4460 or equivalent, 4 GB RAM, a GeForce GTX 970 or equivalent, DirectX 11 and 300 MB of storage. No PS4, PS5, Xbox or mobile version has been announced as of 13 November 2026.',
  },
  {
    question: 'Does Aviassembly have multiplayer or co-op?',
    answer:
      'No. The official feature list describes a single-player campaign plus a Creative mode. "Multiplayer" appears on the store page only as a user-applied tag, not as a supported mode.',
  },
  {
    question: 'Can I install mods or custom parts?',
    answer:
      'Steam Workshop support arrived in Update 8, but it is deliberately limited to sharing aircraft designs. The solo developer has said custom parts are out of scope because maintaining a mod ecosystem is not feasible for one person.',
  },
  {
    question: 'Does Aviassembly support cloud saves and achievements?',
    answer:
      'Yes. Steam Cloud saves were added in Update 10 and achievements arrived in Update 3. Achievements continue to be added in later patches.',
  },
  {
    question: 'What languages does Aviassembly support?',
    answer:
      'The 1.0 update localised the game into French, Spanish, German, Portuguese and Dutch alongside English. The language can be changed in the settings menu, and the developer has said more languages may follow.',
  },
  {
    question: 'What is the difference between normal and hard mode?',
    answer:
      'Hard mode, added in 1.0, makes propellers break much less forgivingly, lowers quest rewards and reduces the scrap you earn, so you cannot unlock everything and have to choose research carefully. Breakable propellers were moved out of the standard game and into hard mode.',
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
