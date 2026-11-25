import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "just volleyball FAQ — default controls, character code imports, controller support, keybinds and the release date, answered from official and community sources.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What are the default controls in just volleyball?',
    answer:
      'WASD moves, the mouse aims, Space jumps (hold to charge), left mouse receives or spikes, right mouse dives or blocks, E sets, and C/V controls the camera. Every action can be rebound in your player profile.',
  },
  {
    question: 'How do I import a character code?',
    answer:
      'Open LOCKER, select PRESETS, choose IMPORT, paste the full JV2: string, confirm the whole string landed, then save the preset.',
  },
  {
    question: 'Why does my character code fail to import?',
    answer:
      'The usual cause is a truncated or whitespace-damaged paste. JV2 codes are long and case-sensitive; copy the string as one clean line and try again.',
  },
  {
    question: 'Does just volleyball support controllers?',
    answer:
      'The Steam listing shows partial controller support and Steam Input. If a controller is unresponsive, fully exit and reopen Steam, as the developer recommends after the launch controller fix.',
  },
  {
    question: 'How do I change keybinds?',
    answer:
      'Open the bindings for your player profile, change one action at a time, and test both the ground and air states of any shared button (right mouse is dive on the ground, block in the air).',
  },
  {
    question: 'When did just volleyball release and how much is it?',
    answer:
      'just volleyball launched on Steam on November 16, 2026, at $7.99.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Default controls, character code imports, controller support and the questions that come up before buying — answered from official and community sources.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
