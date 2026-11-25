import Link from 'next/link';
import { faqPageSchema, videoGameSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import GuideCard from '@/components/GuideCard';
import { getAllGuides } from '@/lib/guides';

// Featured cards come straight from content/guides, so a new site needs no
// edit here: add a .md file and it shows up. The six most recently updated
// guides are shown.
const FEATURED_LIMIT = 6;

// TODO(per site): add 4–8 verified Q&As. Every answer needs a source; keep the
// homepage list short and link to /faq for the full set. Empty = section hidden.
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

const QUICK_LINKS = [
  {
    heading: 'Fix your settings',
    body: 'Camera, keybinds, controller setup and a first-session checklist that keeps your aim free.',
    href: '/guides/best-settings-guide',
    label: 'Open settings guide',
  },
  {
    heading: 'Learn the controls',
    body: 'Default bindings, jumping, diving, blocking, setting and stamina explained.',
    href: '/guides/controls-guide',
    label: 'Open controls guide',
  },
  {
    heading: 'Import a character code',
    body: 'The JV2 import steps, troubleshooting and community code examples.',
    href: '/guides/character-codes-guide',
    label: 'Open codes guide',
  },
];

export default function Home() {
  const featured = getAllGuides()
    .slice(0, FEATURED_LIMIT)
    .map((guide) => ({
      slug: guide.slug,
      title: guide.frontmatter.title,
      description: guide.frontmatter.description,
      category: guide.frontmatter.category || 'Guide',
      updated: guide.frontmatter.updated || '',
    }));

  return (
    <>
      <JsonLd data={videoGameSchema()} />
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}

      <section className="relative py-20 md:py-28 px-4 text-center bg-gradient-to-b from-[#041014] to-[#071013]">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          just volleyball <span className="text-cyan-400">Settings & Codes</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial just volleyball settings, controls and JV2 character code hub — camera and keybind setup, serve and block controls, import steps and practice-lobby advice.
        </p>
        <p className="text-sm text-gray-600 mb-8">
          Updated as patches land · Every page lists its sources
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/guides" className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm">
            Browse all guides
          </Link>
          <Link href="/faq" className="inline-flex items-center gap-2 border border-gray-600 hover:border-cyan-500 text-gray-300 hover:text-cyan-400 px-6 py-3 rounded-lg transition-colors text-sm">
            Read the FAQ →
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white mb-2">Start Here</h2>
        <p className="text-sm text-gray-500 mb-8">
          The most recently updated pages. Anything we cannot verify is labelled as unconfirmed instead of presented as fact.
        </p>
        {featured.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((guide) => (<GuideCard key={guide.slug} {...guide} />))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">No guides published yet.</p>
        )}
        <div className="text-center mt-8">
          <Link href="/guides" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">View All Guides →</Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QUICK_LINKS.map((card) => (
            <div key={card.heading} className="bg-[#0e1b20] border border-[#1d3038] rounded-lg p-5">
              <h3 className="text-white font-semibold mb-2">{card.heading}</h3>
              <p className="text-sm text-gray-400 mb-3">{card.body}</p>
              <Link href={card.href} className="text-sm text-amber-400 hover:underline">{card.label} →</Link>
            </div>
          ))}
        </div>
      </section>

      {FAQ_ITEMS.length > 0 && (
        <section className="max-w-3xl mx-auto px-4 py-16 border-t border-[#1d3038]">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group bg-[#0e1b20] rounded-lg border border-[#1d3038]">
                <summary className="px-5 py-4 cursor-pointer text-white font-medium text-sm hover:text-cyan-400 transition-colors select-none">{item.question}</summary>
                <div className="px-5 pb-4 text-gray-400 text-sm leading-relaxed">{item.answer}</div>
              </details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/faq" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">Read the full FAQ →</Link>
          </div>
        </section>
      )}
    </>
  );
}
