import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Killer Bean FAQ: Release Date, Price, Platforms, Co-op',
  description:
    'Killer Bean FAQ: release date, price, platforms, multiplayer and co-op, controller and Steam Deck support, achievements, cloud saves and system requirements.',
};

// Verified Q&As. Answers come from the Steam store page, appdetails data and
// official patch notes checked on 2026-11-18; unconfirmed items are labelled.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is Killer Bean?',
    answer:
      'Killer Bean is a first- and third-person action roguelike developed and published by Killer Bean Studios LLC. You play a rogue assassin coffee bean fighting the Shadow Agency across procedurally generated islands. It is in Early Access on Windows PC via Steam.',
  },
  {
    question: 'When did Killer Bean release?',
    answer:
      'It released on 8 June 2026 in Early Access. The store says Early Access will probably last about two years, with major content updates planned every two months.',
  },
  {
    question: 'How much does Killer Bean cost?',
    answer:
      'The US store price is $14.99. The developer says the Early Access price is lower than the eventual full-release price, so expect it to rise as content is added. Regional prices vary.',
  },
  {
    question: 'What platforms is Killer Bean on?',
    answer:
      'Windows PC through Steam. The store platform flags list Windows only. No PlayStation, Xbox, Switch, macOS, or Linux version is currently listed, so console releases are unannounced.',
  },
  {
    question: 'Does Killer Bean have multiplayer?',
    answer:
      'Yes. Online PvP entered beta on 15 August 2026 with Free For All and Team Deathmatch across ten maps. It launched with four guns and bots, and is hosted through Steam peer-to-peer networking rather than dedicated servers.',
  },
  {
    question: 'Does Killer Bean have co-op?',
    answer:
      'Not yet. Online friends co-op is on the Early Access roadmap, but it is not in the current feature list and has no release date. Buying the game for co-op today would be buying for a future feature.',
  },
  {
    question: 'Does Killer Bean support controllers?',
    answer:
      'The store lists Partial Controller Support and DualSense Controller Support. Partial means a controller works but not every menu or prompt necessarily has a button icon. The developer has confirmed key bindings.',
  },
  {
    question: 'Does Killer Bean run on Steam Deck?',
    answer:
      'It can run through Steam compatibility, but the store does not carry a Steam Deck Verified badge in the data we checked on 18 November 2026. The v0076 patch fixed the Steam Deck settings menu, so the developer is testing the device.',
  },
  {
    question: 'Does Killer Bean have achievements or cloud saves?',
    answer:
      'The store lists zero achievements at the time of checking. Steam Cloud is listed, so cloud saves are supported, and Steam Leaderboards are also listed as a feature.',
  },
  {
    question: 'What languages does Killer Bean support?',
    answer:
      'English with full audio support, according to the store. Language localisations are on the Early Access roadmap but are not confirmed as current features.',
  },
  {
    question: 'What are the system requirements?',
    answer:
      'Minimum: Windows 10, 3 GHz dual-core CPU, 8 GB RAM, GTX 950, DirectX 12, 19 GB SSD storage. Recommended: Windows 10 or later, 3 GHz quad-core CPU, 16 GB RAM, a GPU with at least 10 GB VRAM, and the same 19 GB SSD.',
  },
  {
    question: 'Is Killer Bean any good?',
    answer:
      'Reception is mixed. At the time of checking, 76% of 1,672 English user reviews were positive, and the last 30 days showed 94% positive across 19 reviews. Launch media coverage was harsher, criticising repetition, performance, audio, and controls while praising movement and bullet-time action.',
  },
  {
    question: 'Is Killer Bean connected to the films?',
    answer:
      'The game is a Killer Bean product from Killer Bean Studios LLC, and its premise follows a betrayal by the Shadow Agency. Film cast lists, parents guides, and viewing guides are a different intent and are not covered on this site.',
  },
  {
    question: 'Does Killer Bean have mods or Steam Workshop support?',
    answer:
      'The store feature list does not include Steam Workshop, and no Workshop category appears in the appdetails data we checked. Treat mod support as unconfirmed and avoid unofficial mod loaders while the game is in Early Access.',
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
