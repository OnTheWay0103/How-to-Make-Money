import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ: Release, Price & Platforms',
  description:
    "Nekopara Sekai Connect FAQ — release dates, price, platforms, languages, account linking, gacha, codes, multiplayer, PC specs and mature content, from official sources.",
};

// Every answer below is grounded in the sources listed at the bottom of the page.
// Where the public record is ambiguous (multiplayer scope, exact linking flow) the
// answer says so instead of guessing. Last checked 2026-11-29.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Nekopara Sekai Connect?',
    answer:
      'It is a free-to-play Neko RPG from GOOD SMILE COMPANY and the newest entry in the NEKOPARA adventure series. The Steam page describes a near-future world where humans live alongside AI-created Nekos; you run the patisserie La Soleil and are invited to the Neko Festival, a worldwide popularity contest whose winner is said to receive any wish from the AI that creates Nekos. The official site labels the genre a "heartful neko comm RPG".',
  },
  {
    question: 'When did Nekopara Sekai Connect release?',
    answer:
      'The mobile version launched on 14 April 2026 in Japan and 30 countries, mainly North America and Southeast Asia, according to the launch press release. The Steam/PC version launched on 18 November 2026, according to the Steam store page and Steam launch coverage.',
  },
  {
    question: 'Is Nekopara Sekai Connect free to play?',
    answer:
      'Yes. The official site says "基本無料（ゲーム内課金あり）" and the Steam page lists Free to Play with in-app purchases. Gems are the premium currency; the official support FAQ has a dedicated "about gem purchases" category. The public pages do not list gem pack prices, so check your regional store.',
  },
  {
    question: 'What platforms is Nekopara Sekai Connect on?',
    answer:
      'iOS via the App Store, Android via Google Play, and PC via Steam, according to the official site. The Steam page lists Windows only. We did not find an official macOS or Linux listing, so do not assume Mac compatibility from the mobile version.',
  },
  {
    question: 'Does Nekopara Sekai Connect support English and Chinese?',
    answer:
      'On Steam, yes: English, Japanese, Simplified Chinese, and Traditional Chinese interface and subtitles, with Japanese audio only, according to the Steam page. The mobile launch supported Japanese and English; Simplified and Traditional Chinese were added with the Steam version, according to Steam launch coverage. Check your mobile store listing for current language support.',
  },
  {
    question: 'Can I link my mobile account to the Steam version?',
    answer:
      'Account linking is supported, according to Steam launch coverage, which says existing mobile players can continue their progress on PC instead of restarting. The official support FAQ also has an "about data transfer" category. The exact linking flow and whether it is one-way are not described publicly, so follow the in-game or support instructions before committing.',
  },
  {
    question: 'Is Nekopara Sekai Connect a gacha game?',
    answer:
      'Yes. The official support FAQ has a dedicated "about gacha" category, and Steam launch coverage describes rate-up banners with increased acquisition chances. The game is generous at launch: the mobile release advertised 10 Neko Gacha tickets per day and up to 220 pulls over 22 days, while the Steam launch advertised up to 130 Gacha Tickets through login bonuses and missions.',
  },
  {
    question: 'Are there any Nekopara Sekai Connect codes?',
    answer:
      'No active official redeem codes were found as of 29 November 2026. The official site has no code list, the Steam page does not advertise a redeem feature, and a third-party tracker last checked in May 2026 and also found none. The game distributes free pulls through login bonuses, missions, and events instead. See the codes guide for how codes would be announced if one appears.',
  },
  {
    question: 'Does Nekopara Sekai Connect have multiplayer?',
    answer:
      'The answer is nuanced. The Steam page\'s own mode list says Single-player, but a "Make 30 Friends" achievement exists, Steam community tags include PvP, Co-op, and Asynchronous Multiplayer, and the mobile launch release mentions ranking battles. Social and competitive features clearly exist, but the exact scope of live multiplayer is not described in the public store text. Check the in-game menus if multiplayer is your deciding factor.',
  },
  {
    question: 'What are the PC system requirements?',
    answer:
      'The Steam page lists a minimum of Windows 11 64-bit, an Intel Core i3-4360 or equivalent, 8 GB RAM, an NVIDIA GeForce GTX 760 or equivalent, DirectX 11, and 10 GB of storage. Only a generic 64-bit requirement is published for the recommended tier; no recommended CPU, GPU, or RAM figure is listed.',
  },
  {
    question: 'Is Nekopara Sekai Connect appropriate for younger players?',
    answer:
      'The Steam page carries a developer mature-content note: characters wear revealing or form-fitting outfits, some scenes show bath towels, and certain depictions emphasise chest or buttocks, but there is "no nudity" and "all characters are adults". We did not find a separate ESRB, PEGI, or CERO rating on the official pages we checked, so we do not state one. Parents should read the developer note rather than relying on a rating that is not published.',
  },
  {
    question: 'Do I need to play the older Nekopara games first?',
    answer:
      'The Steam page calls this the newest entry in the NEKOPARA adventure series, and the official site calls it a new social game connected to the series, featuring La Soleil\'s catgirls and cats from around the world. Neither page states that prior games are required, and the game introduces Nekos from around the world with individual stories. We did not find an official statement that it is a direct sequel to a specific title, so treat "required reading" claims as unconfirmed.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, languages, account linking, gacha, codes, multiplayer, PC specs and mature content — answered from official sources and checked on 29 November 2026.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}

      <section className="mt-10 pt-6 border-t border-[#1d3038]">
        <h2 className="text-lg font-semibold text-white mb-2">Sources</h2>
        <ul className="text-xs text-gray-500 space-y-1 list-disc pl-4">
          <li>Steam store page, app 4437450, fetched 2026-11-29: release date, price, platforms, languages, PC specs, modes, mature-content note, and review snapshot.</li>
          <li>Official site nekoconne.com, fetched 2026-11-29: platforms, free-to-play pricing, genre label, and character section.</li>
          <li>Official support FAQ category page (faq.goodsmilegame.com), fetched 2026-11-29: gacha, gem purchases, and data transfer categories.</li>
          <li>GamesPress launch release, fetched 2026-11-29: mobile launch date, regions, and 220-pull beginner bonus.</li>
          <li>Steam launch coverage (anitoonsplus / monstervine), fetched 2026-11-29: 18 November 2026 PC launch, Chinese support, account linking, 130 Gacha Tickets, Jasmine banner, and event reruns.</li>
          <li>Pressroom Game code-status page, checked 4 May 2026: no active or expired codes at that time.</li>
        </ul>
        <p className="text-xs text-gray-600 mt-3">
          This is an unofficial community site. Game details can change with updates. Found an error? <a href="/contact" className="text-amber-400 hover:underline">Let us know</a>.
        </p>
      </section>
    </div>
  );
}
