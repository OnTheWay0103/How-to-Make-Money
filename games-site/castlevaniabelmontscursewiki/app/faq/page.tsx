import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Castlevania: Belmont’s Curse FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.',
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Castlevania: Belmont’s Curse come out?',
    answer:
      'The Steam store page lists 14 October 2026. Konami’s product page and launch announcement list 15 October 2026, which is a platform and timezone difference rather than a second release date. The game had already been patched twice by 22 October 2026 (versions 1.1.2 and 1.1.3).',
  },
  {
    question: 'How much does Castlevania: Belmont’s Curse cost?',
    answer:
      'The US price is $29.99 for the Standard Edition on Steam and the PlayStation Store, and $39.99 for the Midnight Edition on Steam. The Midnight Edition adds the Digital Sound & Art Gallery, the Trevor Style and Sypha Style costumes, and Family’s Grace (a Relic). Regional pricing varies by storefront.',
  },
  {
    question: 'Which platforms is it on, and at what frame rate?',
    answer:
      'PlayStation 5, Xbox Series X|S, Xbox on PC, Steam and Nintendo Switch. Konami lists 60 fps on PS5, Xbox and PC, and 30 fps on Nintendo Switch. No PS4, Xbox One or native Switch 2 version has been announced.',
  },
  {
    question: 'Does it have multiplayer or co-op?',
    answer:
      'No. The Steam page lists Single-player and the PlayStation Store lists 1 player. Konami has not announced co-op, competitive multiplayer or online play. Steam Cloud and Family Sharing are account features, not multiplayer modes.',
  },
  {
    question: 'Is it a roguelike?',
    answer:
      'Konami has said it is not a roguelike, despite the involvement of the studios behind Dead Cells — that statement is media-reported (PC Gamer, March 2026). The official genre label is 2D Action-Exploration, and the Steam description describes exploration maps and equipment found through exploration rather than run-based progression.',
  },
  {
    question: 'Does the demo save carry over to the full game?',
    answer:
      'Yes, with conditions: the demo save must be on the same platform and the same account, the demo save must be kept, and the full game must be updated to the latest version. Demo sizes are 6 GB on PS5, 5 GB on Xbox Series X|S, 4 GB on Steam and 3 GB on Switch. The demo contains the opening chapter and may restrict some content.',
  },
  {
    question: 'Does it support cross-save?',
    answer:
      'Only within the Xbox ecosystem as far as Konami has published: Xbox Series X|S and Xbox on PC share saves, and a bug that hid saves when switching platforms was marked fixed on 21 October 2026. Konami has not announced cross-save between PlayStation, Switch and Steam. Steam Cloud syncs Steam saves between Steam devices.',
  },
  {
    question: 'Does it run on Steam Deck, and is it Verified?',
    answer:
      'It runs, but it is not confirmed Steam Deck Verified. Konami’s known-issues page says some UI elements may appear partially off-screen on Steam Deck and that it is investigating; the Steam store page did not display a Verified rating when checked on 14 November 2026.',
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
      <section className="mt-12 border-t border-[#1d3038] pt-6">
        <h2 className="text-lg font-semibold text-white mb-3">Sources</h2>
        <p className="text-xs text-gray-500 leading-relaxed mb-3">
          Answers above were checked against these official pages on 14 November 2026. Claims that only media reporting
          supports are labelled as such in the answer.
        </p>
        <ul className="space-y-2 text-sm">
          <li>
            <a href="https://store.steampowered.com/app/4231820/Castlevania_Belmonts_Curse/" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">
              Steam store page
            </a>
            <span className="text-gray-500"> — release date, price, platforms, single-player, languages.</span>
          </li>
          <li>
            <a href="https://www.konami.com/games/castlevania/belmonts_curse/eu/en/product" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">
              KONAMI product page
            </a>
            <span className="text-gray-500"> — editions, frame rates, ratings.</span>
          </li>
          <li>
            <a href="https://www.konami.com/games/castlevania/belmonts_curse/eu/en/demo" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">
              KONAMI demo page
            </a>
            <span className="text-gray-500"> — demo sizes and save-transfer conditions.</span>
          </li>
          <li>
            <a href="https://www.konami.com/games/castlevania/belmonts_curse/eu/en/noti_261014" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">
              KONAMI known issues page
            </a>
            <span className="text-gray-500"> — Steam Deck UI issue and Xbox save switching.</span>
          </li>
          <li>
            <a href="https://store.playstation.com/en-us/product/JP0101-PPSA35399_00-CVBCAPP000000000" className="text-amber-400 hover:underline" rel="noopener noreferrer" target="_blank">
              PlayStation Store
            </a>
            <span className="text-gray-500"> — price, 1 player, offline play, accessibility.</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
