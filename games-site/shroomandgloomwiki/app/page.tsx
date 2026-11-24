import Link from 'next/link';
import { faqPageSchema, videoGameSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import GuideCard from '@/components/GuideCard';
import { getAllGuides } from '@/lib/guides';

// Featured cards come straight from content/guides, so a new site needs no
// edit here: add a .md file and it shows up. The six most recently updated
// guides are shown.
const FEATURED_LIMIT = 6;

// Curated order for the homepage. The cards themselves still come from the
// markdown frontmatter, so titles and descriptions never drift.
const FEATURED_GUIDES = [
  'beginner-guide',
  'characters-guide',
  'combat-deck-guide',
  'explore-deck-guide',
  'progression-unlocks-guide',
  'platforms-price-guide',
];

// Every answer below is supported by the Steam store page or an official
// Steam announcement (see keyword-results/shroomandgloom-sources.md).
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Shroom and Gloom?',
    answer:
      'A moody first-person roguelike double-deckbuilder by Team Lazerbeam, published by Devolver Digital. You build a combat deck for fights and a separate explore deck for navigating dungeons, modifying cards and unlocking weapons. It entered Steam Early Access on 10 September 2026.',
  },
  {
    question: 'How much does Shroom and Gloom cost?',
    answer:
      'It was $14.99 on the US Steam store at the time of writing, with no discount active. The developer says it does not currently plan to change the price between Early Access and full release.',
  },
  {
    question: 'Is Shroom and Gloom on PS5, Xbox or Switch?',
    answer:
      'No console version is listed or announced. Steam lists Windows and macOS only, and the public roadmap covers content updates rather than console ports.',
  },
  {
    question: 'Does Shroom and Gloom work on Steam Deck?',
    answer:
      'Steam rates it Playable rather than Verified. The default controller layout and performance pass, but the compatibility report warns that interface text is not legible on the Deck screen. The developer says it already plays great on the Deck and has Steam Deck verification planned.',
  },
  {
    question: 'Is there multiplayer or co-op?',
    answer:
      'No. Steam lists Shroom and Gloom as Single-player only. You control both the combat and explore decks yourself.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'Yes. A free demo is available as a separate Steam app. It predates the Early Access build, so it does not include the Facility pathway, the fifth character or the post-launch patches.',
  },
  {
    question: 'How long will Shroom and Gloom be in Early Access?',
    answer:
      'The developer plans 12 to 24 months. The current build has two pathways with roughly 300 explore and combat cards each; a third pathway and its first act are scheduled for later updates.',
  },
];

const QUICK_LINKS = [
  {
    heading: 'Starting your first run?',
    body: 'Learn the room order that keeps runs alive: spend the explore deck first, then fight, then turn kills into food.',
    href: '/guides/beginner-guide',
    label: 'Read the beginner guide',
  },
  {
    heading: 'Stuck in a fight?',
    body: 'Status keywords, the roast-and-eat engine, soup pots and the three build families that actually work.',
    href: '/guides/combat-deck-guide',
    label: 'Open the combat guide',
  },
  {
    heading: 'Buying or installing?',
    body: 'Price, platforms, Steam Deck status, demo, languages and what Early Access does and does not include.',
    href: '/guides/platforms-price-guide',
    label: 'Check the purchase facts',
  },
];

export default function Home() {
  const allGuides = getAllGuides();
  const featured = FEATURED_GUIDES
    .map((slug) => allGuides.find((guide) => guide.slug === slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide))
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
          Shroom and Gloom <span className="text-cyan-400">Wiki</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial Shroom and Gloom wiki and guide hub — Roguelike deckbuilder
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
