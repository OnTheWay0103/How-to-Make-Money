import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Backrooms: Code Yellow FAQ: Buying and Platforms',
  description:
    'Backrooms: Code Yellow buying FAQ: release date, price, Windows-only platforms, player count, crossplay, mods, demo, PC requirements and official Discord.',
};

// Answers are drawn from the Steam store page, the Early Access Q&A and the
// official Steam announcements, checked 2026-11-19. A question whose answer is
// "no official listing exists" is worded as such rather than as a confirmed no.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Backrooms: Code Yellow release and is it finished?',
    answer:
      'It launched into Steam Early Access on 25 September 2026. It is not finished: the official Early Access Q&A says the game will stay in Early Access for around 1-2 years and that the full version will add more tasks, enemies and architecture.',
  },
  {
    question: 'How much does Backrooms: Code Yellow cost?',
    answer:
      'USD 9.99 on Steam in the United States. The official Q&A says there are no current plans to increase the price after Early Access. Third-party trackers list a historical 20% discount to USD 7.99, but that is a past promotion, not the current price.',
  },
  {
    question: 'What platforms is Backrooms: Code Yellow on?',
    answer:
      'Windows PC via Steam only. The store page flags Windows true and macOS and Linux false. As of 19 November 2026 there is no official PlayStation, Xbox or Switch store page or announcement, so a console version cannot be confirmed either way.',
  },
  {
    question: 'Is there crossplay or local co-op?',
    answer:
      'No. Steam lists Online Co-op and Single-player, not Cross-Platform Multiplayer or Local Co-Op. Because the game officially ships on one platform, there is nothing to cross-play with. Plan for one PC per player and an internet connection.',
  },
  {
    question: 'How many players can play together?',
    answer:
      'One to six players in online co-op. The Steam categories include Single-player, Multi-player, Co-op and Online Co-op. Since Patch #9 you cannot join a session already in progress: the host must save, exit to the menu, create a lobby, load the save, and then invite.',
  },
  {
    question: 'Does Backrooms: Code Yellow support mods?',
    answer:
      'No official mod support. The store page has no Steam Workshop category and the appdetails payload lists none. Community mods may exist, but there is no official pipeline or compatibility guarantee, and third-party "online fix" downloads are not official.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'No demo is listed on the Steam store page, and the appdetails payload has no demo appid. If you want to test the game, the only official route is to buy it and use Steam\'s refund window.',
  },
  {
    question: 'What are the PC requirements?',
    answer:
      'Minimum: Windows 7 or higher 64-bit, a 2.4 GHz dual-core CPU, 8 GB RAM, 2 GB of video memory, DirectX 11 and 8 GB of storage. Recommended: Windows 10 64-bit, a 2.8 GHz quad-core CPU, 8 GB RAM, 4+ GB of video memory and 8 GB of storage.',
  },
  {
    question: 'Does the game have codes or a redemption system?',
    answer:
      'No. It is a buy-to-play game with no redemption codes, keypad or code-based unlock. This site was built without a codes page for that reason. Any site offering a "code generator" is not official.',
  },
  {
    question: 'Where is the official community?',
    answer:
      'The official Discord invite is https://discord.gg/VfUYG7vWEC, posted in a Steam announcement on 23 September 2026. The support email listed on Steam is Gamemechanicbusiness@gmail.com. The store page lists no separate website.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {FAQ_ITEMS.length > 0 && <JsonLd data={faqPageSchema(FAQ_ITEMS)} />}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, multiplayer support, and the questions that come up before buying — answered from official sources.
      </p>
      {FAQ_ITEMS.length > 0 ? (
        <FAQ items={FAQ_ITEMS} />
      ) : (
        <p className="text-sm text-gray-500">The FAQ is being written. Guide pages are available in the meantime.</p>
      )}
    </div>
  );
}
