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
    question: 'When did Mud and Blood release?',
    answer:
      'Version 1.0 left Steam Early Access on December 21, 2026. Early Access began on November 30, 2021. It is developed and published by urbgames for Windows (Official: Steam appdetails and store page).',
  },
  {
    question: 'How much does Mud and Blood cost?',
    answer:
      'The US price is $12.99, with no discount shown in the Steam API on December 23, 2026. Coverage lists £10.29 and €10.79, and a community guide lists ¥43.00 (Official: Steam appdetails; Community: iGAMEMag, WarpNav).',
  },
  {
    question: 'Does Mud and Blood have multiplayer or co-op?',
    answer:
      'No official multiplayer or co-op is listed; Steam categories are Single-player and Family Sharing only. A community three-player co-op mod exists through the free QuarterMaster mod manager, but modded runs disable Steam achievements and leaderboards (Official: Steam appdetails; Steam News 1.0).',
  },
  {
    question: 'What modes are in Mud and Blood 1.0?',
    answer:
      'Campaign, Classic, Mazocore and Trench. Classic is endless wave defence, Campaign runs from D-Day toward Berlin, Trench is large-scale trench warfare with unit cards and weekly commanders, and Mazocore is a six-man, 400-mile hardcore run added in 1.0 (Official: Steam News 1.0, Dec 22, 2026).',
  },
  {
    question: 'Does Mud and Blood have codes or cheats?',
    answer:
      'No official cheat codes, console commands or redemption codes are documented in the Steam store page, patch notes or achievements page checked on December 23, 2026. It is a paid buy-to-play game; third-party trainers are not official and are [Unconfirmed].',
  },
  {
    question: 'Can I play Mud and Blood on Steam Deck?',
    answer:
      'No official Steam Deck compatibility rating appears in the Steam data checked on December 23, 2026, so Steam Deck playability is [Unconfirmed]. The game is listed for Windows only (Official: Steam appdetails).',
  },
];

const QUICK_LINKS = [
  {
    heading: 'New to Mud and Blood?',
    body: 'Start with the beginner guide: controls, first squad roles, cover vs concealment, suppression and the mistakes that cost the most.',
    href: '/guides/beginner-guide',
    label: 'Read the beginner guide',
  },
  {
    heading: 'Which mode should you play?',
    body: 'Compare Classic wave defence, the Campaign route to Berlin, Trench cards and commanders, and the 400-mile Mazocore mode.',
    href: '/guides/classic-mode-guide',
    label: 'Open the mode guides',
  },
  {
    heading: 'Just want the facts?',
    body: 'Release date, price, platforms, system requirements, demo, mods and co-op status are collected on the FAQ page.',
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
          Mud and Blood <span className="text-cyan-400">Wiki</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial Mud and Blood wiki and guide hub — beginner guides, mode guides, tier lists, ribbon and achievement guides, and FAQs, written from official sources and labelled where a claim is only community-reported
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
