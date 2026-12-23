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
    question: 'When did A Game About Digging A Hole Together release?',
    answer: 'It launched on December 4, 2026 at 11:00 PM JST on PC (Steam, Epic Games Store, Xbox on PC), PlayStation 5 and Xbox Series X|S, with Xbox Game Pass on day one. The Nintendo Switch 2 date is described differently across official sources, so check the release date guide for the current status (Official: Shochiku release announcement; Steam News).',
  },
  {
    question: 'How much does A Game About Digging A Hole Together cost?',
    answer: 'The list price is $5.99 USD (also quoted as 5.99 EUR by the publisher). Owners of the 2025 original can buy it through a Steam bundle and pay only for the game they do not already own (Official: Steam appdetails; rokaplay release-day press release).',
  },
  {
    question: 'Is A Game About Digging A Hole Together multiplayer?',
    answer: 'Yes. It supports online co-op for 1 to 4 players with crossplay across supported platforms. Co-op is online only with no split screen, and more than four players is not possible (Official: rokaplay Help Center; Steam store page).',
  },
  {
    question: 'Does crossplay work with Nintendo Switch 2?',
    answer: 'Not at the moment. Patch 1.0.4 (December 18, 2026) says crossplay with all other platforms still works except Nintendo Switch 2, because the Switch 2 version is on a different game version while patches wait for Nintendo approval (Official: Steam News Patch 1.0.4).',
  },
  {
    question: 'How do keys and the good ending work?',
    answer: 'There is one key per run, and you collect all three on the same save. Players found them deep down in the rock layer and further below. Patch 1.0.4 added a failsafe so a key that does not spawn is given anyway (Official: rokaplay Help Center; Steam News).',
  },
  {
    question: 'Is there a demo or codes for A Game About Digging A Hole Together?',
    answer: 'No free demo is listed on the Steam store page, and there is no redeem-code system. The game is a $5.99 paid title, so ignore pages promising codes or free money (Official: Steam store page; rokaplay Help Center).',
  },
];

const QUICK_LINKS = [
  {
    heading: 'New to the game?',
    body: 'Start with the beginner guide: host-code invites, Greeting Cards saves, shovel overheating and the tools that open deeper ground.',
    href: '/guides/beginner-guide',
    label: 'Browse guides',
  },
  {
    heading: 'Stuck on a boss or a system?',
    body: 'Keys, upgrades, crossplay and patch 1.0.4 notes explain each system step by step, with the patch version noted on every page.',
    href: '/guides/keys-and-endings',
    label: 'Open the guides',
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
          A Game About Digging A Hole Together <span className="text-cyan-400">Wiki</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial A Game About Digging A Hole Together wiki and guide hub — beginner guides, tier lists, boss strategies, and FAQs, written from official sources and labelled where a claim is only community-reported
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
