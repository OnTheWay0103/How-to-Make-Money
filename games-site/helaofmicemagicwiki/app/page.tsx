import Link from 'next/link';
import { faqPageSchema, videoGameSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import GuideCard from '@/components/GuideCard';
import { getAllGuides } from '@/lib/guides';

// Featured cards come straight from content/guides, so a new site needs no
// edit here: add a .md file and it shows up. The six most recently updated
// guides are shown.
const FEATURED_LIMIT = 6;

// 6 verified Q&As shown on the homepage; the full set lives on /faq. Every answer cites its source.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Hela: of Mice & Magic release?',
    answer: 'It launched on December 1, 2026 on PC (Steam, Epic Games Store, Xbox PC), PlayStation 5, Xbox Series X|S and Nintendo Switch 2, all on the same day. Xbox Game Pass players could play it on day one (Official: Steam appdetails; Windup official FAQ; Steam News).',
  },
  {
    question: 'How much does Hela: of Mice & Magic cost?',
    answer: 'The Steam list price is $29.99 USD with no discount shown on December 24, 2026. There is also a physical Harmony Edition and a 10% Steam bundle with Moomin: Midsummer Madness (Official: Steam appdetails; Steam News Dec 9, 2026).',
  },
  {
    question: 'Is Hela: of Mice & Magic multiplayer?',
    answer: 'Yes. You can play solo, in two-player local split-screen, or online with up to four players. Split-screen and online can be mixed, but at most two players share a device and four humans fill a session. The Shade System fills missing spots with up to three copies of your mouse (Official: Steam store page; Windup official FAQ).',
  },
  {
    question: 'Does Hela have crossplay, and do I need an Epic account?',
    answer: 'Crossplay is supported through Epic Online Services, which needs a free Epic Games account. Since Patch 1.3.1 (December 17, 2026) Steam players can instead pick Steam Only, which needs only Steam accounts. Everyone in a group must pick the same mode (Official: Steam News Patch 1.3.1; Steam Only Multiplayer guide).',
  },
  {
    question: 'Is Hela a combat game? Is there a boss fight?',
    answer: 'No. Hela has no traditional combat, no fall damage and no game over. Some creatures can be avoided or distracted, and a few become friends; the store page and FAQ describe it as a relaxed open-world adventure (Official: Windup official FAQ; Steam store page).',
  },
  {
    question: 'Is there a code for Hela: of Mice & Magic?',
    answer: 'There is no redeem-code system: Hela is a $29.99 buy-to-play game and the official pages list no codes. Searches for a "code" or "safe code" refer to in-game puzzles, which community guides cover separately (Official: Steam appdetails; Windup official FAQ).',
  },
];

const QUICK_LINKS = [
  {
    heading: 'New to the game?',
    body: 'Start with the beginner guide: mouse-sized controls, Froggy, the Shade System, your first Arctic Tonic and the first-hour route.',
    href: '/guides/beginner-guide',
    label: 'Read the beginner guide',
  },
  {
    heading: 'Playing with friends?',
    body: 'Co-op, split-screen, crossplay and the Steam Only mode are explained step by step, with the patch notes that changed them.',
    href: '/guides/co-op-crossplay',
    label: 'Open the co-op guide',
  },
  {
    heading: 'Just want the facts?',
    body: 'Release date, price, platforms, Game Pass and the questions that come up before buying are collected on the FAQ page.',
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
          Hela: of Mice & Magic <span className="text-cyan-400">Wiki</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial Hela: of Mice & Magic wiki and guide hub — beginner guides, co-op crossplay, Froggy abilities, brewing recipes, and FAQs, written from official sources and labelled where a claim is only community-reported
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
