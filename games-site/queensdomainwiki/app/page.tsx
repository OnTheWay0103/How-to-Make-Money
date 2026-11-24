import Link from 'next/link';
import { faqPageSchema, videoGameSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import GuideCard from '@/components/GuideCard';
import { getAllGuides } from '@/lib/guides';

// Curated order for the homepage. Slugs that do not exist yet are skipped, so
// this stays safe while the guide set grows.
const FEATURED_GUIDES = [
  'beginner-guide',
  'weapons-and-evolutions',
  'all-bosses',
  'tower-of-knowledge-walkthrough',
  'map-and-treasure-rooms',
  'endings-and-achievements',
];

const FEATURED_LIMIT = 6;

// Verified Q&As only. Every answer maps to the Steam store page or the
// independent platform testing linked from /faq; anything unconfirmed is
// marked as such on the full FAQ page.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Queen\'s Domain release?',
    answer:
      'Queen\'s Domain released on 30 October 2026 for PC via Steam, PS5, Xbox Series X|S, and Nintendo Switch 2. It is $19.99 and single-player only.',
  },
  {
    question: 'Does Queen\'s Domain have multiplayer or co-op?',
    answer:
      'No. The Steam store page lists the game as Single-player, and no co-op or multiplayer mode is advertised.',
  },
  {
    question: 'Does Queen\'s Domain autosave?',
    answer:
      'No. You save manually at Crystal Monuments. Death reloads your last save, so unsaved exploration, levels, and pickups are lost.',
  },
  {
    question: 'Is there a map in Queen\'s Domain?',
    answer:
      'No. The game has no map screen or minimap, only a compass. Crystal Monuments double as fast-travel points once activated.',
  },
  {
    question: 'How long is Queen\'s Domain?',
    answer:
      'Media coverage describes a 40+ hour campaign, though that is an editorial estimate rather than an official playtime. Exploring without a map takes longer.',
  },
  {
    question: 'Is there a Queen\'s Domain demo?',
    answer:
      'Yes. The free demo released on 4 December 2025 and covers the opening area, the first dungeon, and a boss in about one hour. Whether demo progress carries over is unconfirmed.',
  },
];

const QUICK_LINKS = [
  {
    heading: 'New to the game?',
    body: 'Start with the Power Meter, the Crystal Monument save rule, and the early route that unlocks the shop and Wind Dash.',
    href: '/guides/beginner-guide',
    label: 'Read the beginner guide',
  },
  {
    heading: 'Stuck in the Tower?',
    body: 'The seven-gargoyle solution is Gargoyle III plus Gargoyle VII. The full walkthrough covers the basement, Manticore, and Necronomicon.',
    href: '/guides/tower-of-knowledge-walkthrough',
    label: 'Open the walkthrough',
  },
  {
    heading: 'Just want the facts?',
    body: 'Release date, price, platforms, demo, performance, and the questions that come up before buying are on the FAQ page.',
    href: '/faq',
    label: 'Read the FAQ',
  },
];

export default function Home() {
  const allGuides = getAllGuides();
  const picked = FEATURED_GUIDES
    .map((slug) => allGuides.find((guide) => guide.slug === slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide));
  const featured = (picked.length > 0 ? picked : allGuides.slice(0, FEATURED_LIMIT))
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
          Queen's Domain <span className="text-cyan-400">Wiki</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial Queen's Domain wiki and guide hub — First-person action RPG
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
