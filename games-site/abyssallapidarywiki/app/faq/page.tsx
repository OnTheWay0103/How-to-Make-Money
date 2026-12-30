import type { Metadata } from 'next';
import Link from 'next/link';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Abyssal Lapidary FAQ: Release, Price, Platforms, Demo',
  description:
    'Abyssal Lapidary FAQ: December 9 2026 release date, $17.99 price, Windows-only and Steam Deck status, controller support, demo, languages and achievements.',
};

// Verified Q&As — answers use only the official sources checked 2026-12-30
// (Steam appdetails, Steam store HTML, Steam News API, GetNumberOfCurrentPlayers).
// Community-only claims are labelled [Community]. Long-form answers live in
// content/guides/abyssal-lapidary-release-date-price-and-platforms.md.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Abyssal Lapidary release?',
    answer:
      'December 9, 2026 at 7:00 PM PST, on Steam for Windows. Steam appdetails lists "Dec 9, 2026" and the December 4 launch announcement says "December 9, at 7:00 PM (PST)".',
  },
  {
    question: 'How much is Abyssal Lapidary?',
    answer:
      '$17.99 USD on Steam (checked December 30, 2026, no active discount). The launch promotion was 12% off — $15.83 — from December 9 through December 23, 2026. Bundles with games such as ReStory and DREADMOOR can be cheaper if you already own the other titles.',
  },
  {
    question: 'Which platforms is Abyssal Lapidary on?',
    answer:
      'Windows PC via Steam only. Steam lists Windows true, macOS false and Linux false, and no PS5, Xbox, Switch or Game Pass version has been announced. The 13 official Steam posts from June to December 2026 mention no console.',
  },
  {
    question: 'Is Abyssal Lapidary Steam Deck Verified?',
    answer:
      'No — Steam currently rates it "Playable" (category 2), with minor notes about the default controller config, controller glyphs, text input and interface text. The December 28, 2026 update (v1.0.8) optimised the UI and text for Steam Deck and added a font-size option.',
  },
  {
    question: 'Does Abyssal Lapidary support controllers?',
    answer:
      'Yes, since December 28, 2026 (v1.0.8): "Added controller support, allowing players to freely switch between controller and keyboard and mouse controls at any time." At launch the game was keyboard and mouse only.',
  },
  {
    question: 'Is there a demo?',
    answer:
      'The public demo was live during Steam Next Fest in October 2026 and was delisted at 2:00 AM December 9, 2026 (PST). It offered "4+ hours of content in a single playthrough, covering roughly 25% of the full game", and demo saves carry over into the full release.',
  },
  {
    question: 'Is Abyssal Lapidary multiplayer?',
    answer:
      'No. Steam categories list Single-player only. Steam Workshop lets you share and subscribe to jewellery designs, but there is no co-op, PvP or online multiplayer.',
  },
  {
    question: 'Does Abyssal Lapidary have mods or Steam Workshop support?',
    answer:
      'Yes — Steam Workshop is listed as a Steam category and was available at launch. In the December 10, 2026 announcement the developer says players can "share and subscribe to jewellery designs", and warns: "Malware mods have been turning up more often lately. Please stick to creators you trust." The December 17 post lists "Expanded Mod Support" (feature and QoL mods) as something being explored, with no date.',
  },
  {
    question: 'Does Abyssal Lapidary have DLC?',
    answer:
      'No DLC was listed in Steam appdetails on December 30, 2026. The full game includes the complete story, branching endings, client storylines and private commissions.',
  },
  {
    question: 'How many languages does the game support?',
    answer:
      'Ten, all with full audio: English, Simplified Chinese, Traditional Chinese, French, German, Spanish (Spain), Japanese, Korean, Russian and Brazilian Portuguese. The June 12 playtest announcement said "some non-Chinese localizations have been assisted by AI during development", and the November 20 developer post says the publisher and developer have been working with a professional localisation team for the full release.',
  },
  {
    question: 'How many achievements are there?',
    answer:
      '31, according to Steam appdetails. Ten are highlighted on the store: The Red of Desire, Silver Licence, Gold Licence, Quartz Licence, The First Cervical Vertebra, The Boundless Black Pool, Forget Me Not, My Precious, For a King and The Book of Stones.',
  },
  {
    question: 'Are there codes for Abyssal Lapidary?',
    answer:
      'No. It is a paid single-player game with no code redemption system; no official post mentions codes. The only free content was the demo and the pre-launch playtest.',
  },
  {
    question: 'What are the PC system requirements?',
    answer:
      'Minimum: Windows 10 64-bit, Intel Core i5-8400 or AMD Ryzen 5 2600, 8 GB RAM, NVIDIA GTX 1650 / GTX 1060 6GB / AMD RX 570 (4 GB VRAM), DirectX 12, 10 GB storage. Recommended: Windows 10/11 64-bit, i5-10400 or Ryzen 5 3600, 16 GB RAM, NVIDIA RTX 4070 or AMD RX 7900 XT.',
  },
  {
    question: 'What do players say about Abyssal Lapidary?',
    answer:
      'Steam reviews are Very Positive: 1,830 of 2,055 reviews are positive (about 89%) across all languages as of December 30, 2026, and English reviews sit at 91% of 1,097. Top-rated reviews praise the ore-to-jewellery loop and jewellery designer and criticise the steep opening and late-game economy [Community].',
  },
  {
    question: 'How many people are playing?',
    answer:
      'The Steam API reported 5,388 players online on December 30, 2026. The developer announced the game had "sold over 150,000 copies" on December 17, 2026.',
  },
  {
    question: 'How long is Abyssal Lapidary?',
    answer:
      'The developer says "a playthrough is about 20 hours, depending on how you play" (December 4, 2026 announcement). One reviewer reported 52 hours for 100% achievements and both endings [Community].',
  },
  {
    question: 'Does the game contain AI-generated art or voice?',
    answer:
      'The developer addressed this on November 20, 2026: AI coding was used only for an old game-jam prototype that "stayed in that old early build", the features were rebuilt by hand in the new project, and "no generative AI is used to make the art or audio in the demo and full release".',
  },
  {
    question: 'Does the game have a roadmap?',
    answer:
      'There is no published roadmap. The December 17, 2026 post lists controller support, VRAM optimisation and "smaller content updates" as the focus, with "Expanded Mod Support" and new display options such as jewellery boxes and mannequins as ideas being explored. Controller support shipped on December 28, 2026.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Abyssal Lapidary FAQ</h1>
      <p className="text-gray-400 mb-8">
        Release date, price, platforms, Steam Deck status, controller support, demo, languages and
        achievements — answered from official Steam sources checked December 30, 2026. Community-only
        claims are labelled [Community].
      </p>
      <FAQ items={FAQ_ITEMS} />
      <div className="mt-10 text-sm text-gray-400">
        <p>
          Longer answers and the full timeline are in the{' '}
          <Link
            href="/guides/abyssal-lapidary-release-date-price-and-platforms"
            className="text-amber-400 hover:underline"
          >
            release date, price and platforms guide
          </Link>
          . New to the game? Start with the{' '}
          <Link href="/guides/abyssal-lapidary-beginner-guide" className="text-amber-400 hover:underline">
            beginner guide
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
