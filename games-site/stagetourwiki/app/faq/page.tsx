import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'STAGE TOUR FAQ: Release Date, Price, Platforms and Modes',
  description:
    'STAGE TOUR FAQ answering release date, prices, platforms, multiplayer and crossplay, instruments, setlist size, Tour Mode, controllers and offline play.',
};

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When does STAGE TOUR release?',
    answer:
      'The official STAGE TOUR FAQ gives December 10, 2026. The Steam store API for appid 4452700 lists 9 Dec, 2026, so two official sources differ by one day. Hardware bundle QR codes unlock at 12am ET on December 10. Exact digital store unlock times by region are unconfirmed.',
  },
  {
    question: 'What platforms is STAGE TOUR on?',
    answer:
      'PC via Steam and Epic Games Store (Windows and Linux, no macOS), PlayStation 5, Xbox Series X|S and Nintendo Switch 2. Digital copies are sold on Steam, PlayStation, Xbox, Epic Games Store and Nintendo eShop. Regional versions are ESRB for North America and PEGI, USK or ACB for Europe and Oceania.',
  },
  {
    question: 'How much does STAGE TOUR cost?',
    answer:
      'The digital game is $39.99 USD on Steam in the US. Official hardware bundles are listed at $129.99 for Game + Kramer guitar, $199.99 for Game + Duo Kramer, $299.99 for Game + Band Kit and $349.99 for Game + Pro Band Kit. Standalone hardware includes the Kramer guitar at $109.99 and Drum Kit at $199.99. STAGE TOUR is buy-to-play and has no in-game redeem codes or discount-code system.',
  },
  {
    question: 'Does STAGE TOUR have multiplayer and crossplay?',
    answer:
      'Yes. Quickplay and Karaoke support up to four players locally or online with any instrument combination, with crossplay enabled across platforms. Tour Mode is single-player. Judgements shares Quickplay-style functionality. Core gameplay works offline, while online multiplayer and leaderboards require a connection and a Stage Tour account created in Settings.',
  },
  {
    question: 'What instruments can I play?',
    answer:
      'Lead, Groove, Drums, Vocals, Arcade 4-Lane and Arcade 5-Lane. Standard difficulties are Easy, Medium, Hard and Expert, with Expert+ for Drums. Arcade 4-Lane and 5-Lane can be played with a standard gamepad or keyboard without an instrument controller.',
  },
  {
    question: 'How many songs are at launch?',
    answer:
      '95 licensed songs spanning six decades according to the official Game Guide and FAQ: 1970s 3, 1980s 6, 1990s 10, 2000s 11, 2010s 14 and 2020s 51. The official guide says DLC packs and Events will expand the library from 2027.',
  },
  {
    question: 'What is Tour Mode?',
    answer:
      'Tour Mode is a single-player roguelite campaign. A full run is 15 songs across five stages of three gigs, with the third gig of each stage a Stage Boss and the fifth stage ending in a Final Boss. You earn Stars through performance and Crowd Goals, spend them on Effect Pedals and Consumables, and choose a Signature Effect. Failing a song ends the run. At launch Tour supports Lead, Groove and Arcade 4-Lane/5-Lane, not Drums or Vocals.',
  },
  {
    question: 'Will STAGE TOUR have character creation?',
    answer:
      'RedOctane has not announced a free character creator or face-customization system. Official sources describe over 50 preset bandmates with backstories and alternate styles, unlocked by profile levels, challenges and cosmetic tokens in the Collections menu, plus over 180 collectible guitars and basses. Future creator plans are unconfirmed.',
  },
  {
    question: 'Which controllers work with STAGE TOUR?',
    answer:
      'Official hardware includes the Kramer Wireless Guitar Controller, Stage Tour Drum Kit and USB microphones. The official Legacy Hardware Compatibility page lists many legacy guitar and drum controllers, with the broadest support on PC and shorter lists for PS5, Xbox Series X|S and Switch 2. Custom button bindings were removed before launch and are planned for a future update patch with no date announced.',
  },
  {
    question: 'Is there a demo, Steam Workshop support or achievements?',
    answer:
      'No demo is announced in the official FAQ or Steam listing. Steam Workshop is not listed as a category and mod support has not been announced. Steam Achievements are enabled, and the store page lists achievements among its categories. Demo and Workshop support are unconfirmed.',
  },
  {
    question: 'Can I play STAGE TOUR offline?',
    answer:
      'Yes. The official FAQ states core functionality is unaffected offline. Online multiplayer and leaderboards require an internet connection and a Stage Tour account. Local multiplayer modes such as Quickplay and Karaoke work without online play.',
  },
  {
    question: 'Does the hardware bundle QR code give a game code?',
    answer:
      'The QR code on the guitar is the unique game download code for the pre-order hardware version, not an in-game redeem code. Scanning it leads to a redemption page that unlocks at 12am ET on December 10 to obtain the platform key. PS5 game and hardware bundles include a disc and have no QR code.',
  },
  {
    question: 'Are STAGE TOUR instruments compatible with other rhythm games?',
    answer:
      'The official FAQ says PC instruments can be used in Fortnite Festival, Guitar Hero 3 and Aerosmith (guitar only), Guitar Hero World Tour, Clone Hero, YARG and more. Xbox Series X|S instruments work with Rock Band 4 and Fortnite Festival, PS5 instruments with Rock Band 4, Fortnite Festival and legacy PS3 games, and Switch 2 instruments with Fortnite Festival.',
  },
  {
    question: 'Why is Switch 2 drum hardware missing and Tour Mode missing Drums?',
    answer:
      'The official Game Guide footnotes Switch 2 drums as releasing after launch, and the compatibility page lists no legacy drum kits confirmed for Switch 2. The official FAQ says Tour Mode at launch focuses on guitar/controller play with Lead, Groove and Arcade modes, and says future support depends on player feedback. No Switch 2 drum release date is announced.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer, instruments, setlist and Tour Mode — answered from official STAGE TOUR sources checked December 14, 2026.
      </p>
      <FAQ items={FAQ_ITEMS} />
      <div className="mt-10 pt-6 border-t border-[#1d3038] text-xs text-gray-500 space-y-1">
        <p>
          Sources: Official STAGE TOUR FAQ (stagetour.com/pages/faq), Official Stage Tour Game Guide (stgame.io/gameguide), Steam store page for appid 4452700, Stage Tour Launch Update (2026-12-11) and Shipping Update (2026-12-09).
        </p>
        <p>
          Full guides: <a href="/guides/release-date-platforms" className="text-amber-400 hover:underline">release date and platforms</a>,{' '}
          <a href="/guides/price-bundles-editions" className="text-amber-400 hover:underline">price and bundles</a>,{' '}
          <a href="/guides/controllers-compatibility" className="text-amber-400 hover:underline">controller compatibility</a>,{' '}
          <a href="/guides/drums-guide" className="text-amber-400 hover:underline">drums</a>,{' '}
          <a href="/guides/beginner-guide" className="text-amber-400 hover:underline">beginner guide</a>,{' '}
          <a href="/guides/multiplayer-crossplay" className="text-amber-400 hover:underline">multiplayer and crossplay</a>,{' '}
          <a href="/guides/setlist-songs" className="text-amber-400 hover:underline">setlist</a> and{' '}
          <a href="/guides/bandmates-characters" className="text-amber-400 hover:underline">bandmates</a>.
        </p>
      </div>
    </div>
  );
}
