import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    "Rayman Legends Retold FAQ — release date, price, platforms, multiplayer support, and the questions that come up before buying.",
};

// Verified Q&As only. Sources: Ubisoft launch coverage, Xbox Wire, Steam appdetails
// and Digital Foundry / VGC, all fetched 2026-12-04. Community-only figures are
// worded as estimates; nothing here is invented.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did Rayman Legends Retold release?',
    answer:
      'Rayman Legends Retold released on December 3, 2026 for PS5, Xbox Series X|S, Nintendo Switch 2 and PC. It was originally announced for October 1, 2026 and delayed to December.',
  },
  {
    question: 'How much does Rayman Legends Retold cost?',
    answer:
      'The Standard Edition is $39.99 and includes Rayman Origins: Enhanced Edition. The Deluxe Edition is $49.99 and adds the Retro Pack (four costumes) and an in-game Art Gallery. A separate $9.99 Deluxe Upgrade is sold for Standard owners.',
  },
  {
    question: 'Does Rayman Legends Retold have online co-op or crossplay?',
    answer:
      'No built-in online co-op or crossplay has been announced. The game supports solo play and up to four players in local couch co-op. On PC, Steam lists Remote Play Together, which streams a local session to a friend, but that is not a native online mode.',
  },
  {
    question: 'Is there a Rayman Legends Retold demo?',
    answer:
      'There is no public downloadable demo as of December 4, 2026. The playable demo was an event-only booth build shown at Gamescom 2026 and Paris Games Week 2026, not a store download.',
  },
  {
    question: 'Is Rayman Legends Retold a remake or a remaster?',
    answer:
      'It is a 3D reimagining, not a one-to-one remaster. Ubisoft rebuilt the 2013 game in 3D and added a retold story with voiced cinematics, the new Land of the Livid Dead sixth realm, four new musical stages, dragon-riding sequences, the Cave of Trials and Kung Foot Evo.',
  },
  {
    question: 'Does the Standard Edition include Rayman Origins?',
    answer:
      'Yes. Both Ubisoft and Xbox Wire confirm that the Standard Edition bundles Rayman Origins: Enhanced Edition, which adds 4K visuals, new collectibles and rewards, and quality-of-life improvements.',
  },
  {
    question: 'How does Rayman Legends Retold run on Switch 2?',
    answer:
      'Digital Foundry reports a mostly consistent 60 fps with occasional dips, and about 720p internal when docked upscaled via DLSS. Ubisoft told VGC it targets 4K docked via DLSS and 1080p handheld, so the internal render and output resolution are reported differently.',
  },
  {
    question: 'How many players can play locally?',
    answer:
      'Up to four players can play in couch co-op on one screen. The four playable heroes are Rayman, Globox, Barbara and Grand Minimus, and all are available from the start.',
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
