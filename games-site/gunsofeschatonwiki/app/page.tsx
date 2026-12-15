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
    question: 'When does Guns of Eschaton release?',
    answer:
      'It is out now. Steam lists December 7, 2026, while the publisher press releases, PlayStation Store and Xbox Store give December 8, 2026. The one-day gap is a store-listing difference between official sources, documented on the release date page.',
  },
  {
    question: 'What platforms is Guns of Eschaton on?',
    answer:
      'PC via Steam (Windows 10 64-bit and above), PlayStation 5 and Xbox Series X|S. No PS4, Xbox One or Switch version has been announced as of December 15, 2026.',
  },
  {
    question: 'How much does Guns of Eschaton cost?',
    answer:
      'The standard edition is $49.99 in the US on Steam, PS5 and Xbox. Steam showed a 10% launch discount to $44.99 on December 15, 2026. The Pay to Lose Edition is $59.99 on PS5 and $59.99+ on Xbox, and the Pay to Lose DLC is $10.99 on Steam and Xbox.',
  },
  {
    question: 'Is there a free demo?',
    answer:
      'Yes. A free standalone demo is on Steam (appid 5130460) and returned on December 14, 2026. It lasts about an hour, is set in the Desert & Canyon of the Dead with the Eye Angel boss at the end, is single-player only, and progress does not carry over.',
  },
  {
    question: 'Does Guns of Eschaton have co-op and crossplay?',
    answer:
      'It has two-player online co-op with no crossplay: both players must be on the same platform. Story progress stays with the Host while the Guest keeps Memories, experience, weapons and abilities. There is no couch co-op.',
  },
  {
    question: 'Can invasions be turned off?',
    answer:
      'Yes. Open Multiplayer → General → Allow Invasions; in co-op the Host setting applies. Invasions are on by default. Solo invasions only happen while the Buffalo-Grip Pills effect is active.',
  },
  {
    question: 'Is Guns of Eschaton on Game Pass or disc?',
    answer:
      'No. It is not listed on Xbox Game Pass as of December 15, 2026, and no physical disc edition has been announced. The Xbox Game Pass note is the subscription needed for console online multiplayer, not library inclusion.',
  },
  {
    question: 'What are the review scores?',
    answer:
      'On December 15, 2026, Metacritic listed 76 for PC from 16 critic reviews and 71 for PS5 from 9 critic reviews. Steam user reviews were Mostly Positive at 73% of 597 reviews.',
  },
];

const QUICK_LINKS = [
  {
    heading: 'New to the game?',
    body: 'Start with the beginner guide: weak-point order, the Cherokee Codex, manual reloads, parry and dash, campfires and Memories.',
    href: '/guides/beginner-guide',
    label: 'Read the beginner guide',
  },
  {
    heading: 'Weapons, bullets and builds?',
    body: 'The weapons guide covers 20+ 19th-century firearms and bullet types, and the tier list ranks which systems to learn first.',
    href: '/guides/weapons-bullets-guide',
    label: 'Open the weapons guide',
  },
  {
    heading: 'Just want the facts?',
    body: 'Release date, price, editions, demo, co-op, crossplay and the questions that come up before buying are collected on the FAQ page.',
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
          Guns of Eschaton <span className="text-cyan-400">Wiki</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-2">
          Unofficial Guns of Eschaton wiki and guide hub — beginner guides, tier lists, boss strategies, and FAQs, written from official sources and labelled where a claim is only community-reported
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
