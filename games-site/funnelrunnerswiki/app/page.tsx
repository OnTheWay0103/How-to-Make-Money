import Link from 'next/link';
import { faqPageSchema, videoGameSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import GuideCard from '@/components/GuideCard';
import { getAllGuides } from '@/lib/guides';

// Featured cards come straight from content/guides, so a new site needs no
// edit here: add a .md file and it shows up. The six most recently updated
// guides are shown.
const FEATURED_LIMIT = 6;

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Funnel Runners release?',
    answer:
      'Funnel Runners entered Steam Early Access on July 16, 2026, developed and published by Supernova Studios LLC. Early Access is expected to last approximately one year; no official 1.0 release date has been announced.',
  },
  {
    question: 'How much does Funnel Runners cost?',
    answer:
      'Funnel Runners costs $14.99 USD. On December 18, 2026 it was 40% off at $8.99 during a promotion ending January 4. It is not free to play, and the developer says there will be no paid DLC during Early Access and the base price will rise at 1.0.',
  },
  {
    question: 'Is Funnel Runners multiplayer?',
    answer:
      'Yes. It supports online co-op for 1 to 8 players on Windows PC through Steam, and solo play can be done completely offline. It does not have local split-screen co-op or crossplay with consoles because it is Steam-only.',
  },
  {
    question: 'Which platforms is Funnel Runners on?',
    answer:
      'Windows 10 and 11 x64 through Steam. Steam lists no macOS or Linux version, the official site links only to Steam, and no PS5, Xbox, Game Pass or mobile version has been announced.',
  },
  {
    question: 'How many maps and achievements are in Funnel Runners?',
    answer:
      'Two biomes are live: American Suburbs and The Great Plains, each with three procedural map variations. The game has 53 Steam Achievements, six of them hidden, including 15 added in The Great Plains update.',
  },
  {
    question: 'Does Funnel Runners have codes, mods or a demo?',
    answer:
      'No official in-game codes, Steam Workshop or mod support, or Steam demo are listed for Funnel Runners as of December 18, 2026. The game is buy-to-play, and official patch notes document ongoing free content updates.',
  },
];

const QUICK_LINKS = [
  {
    heading: 'New to the game?',
    body: 'Start with the beginner guide: the 20-minute loop, first-run priorities, moodlets and the settings worth changing first.',
    href: '/guides/beginner-guide',
    label: 'Read the beginner guide',
  },
  {
    heading: 'Can’t get the van running?',
    body: 'The van repair guide lists every documented fault, the parts and tools involved, and the five repair minigames.',
    href: '/guides/van-repair-guide',
    label: 'Open the van repair guide',
  },
  {
    heading: 'Just want the facts?',
    body: 'Release date, price, platforms, Steam Deck, multiplayer, achievements and demo answers are collected on the FAQ page.',
    href: '/faq',
    label: 'Read the FAQ',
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
          Funnel Runners <span className="text-cyan-400">Wiki</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial Funnel Runners wiki and guide hub — beginner tips, van repairs, maps, co-op guides, achievements and patch notes, written from official sources and labelled where a claim is unconfirmed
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
