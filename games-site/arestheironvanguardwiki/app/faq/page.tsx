import type { Metadata } from 'next';
import { faqPageSchema } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'ARES: The Iron Vanguard FAQ: Release and Platforms',
  description:
    "ARES: The Iron Vanguard FAQ covering release dates, platforms, crossplay, controller support, file size, monetisation and PvP, answered from official sources.",
};

// TODO(per site): 4–10 verified Q&As. Same rules as guide pages — no answer
// without a source, and a claim that only the community supports is worded as
// such. Empty = the placeholder below renders instead of fabricated answers.
const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'When did ARES: The Iron Vanguard release?',
    answer:
      'The global launch was September 15, 2026 on the Apple App Store, Google Play and PC. The Steam version launched on November 18, 2026. The Steam store lists 18 Nov, 2026 as its release date; both dates are official and refer to different platforms.',
  },
  {
    question: 'What platforms is ARES available on?',
    answer:
      'iOS, Android, PC and Steam. There is no announced PlayStation, Xbox, Mac or Linux version. The Steam store lists Windows only, and no official source has announced a console release.',
  },
  {
    question: 'Does ARES support crossplay and cross-save?',
    answer:
      'Yes. The Steam version shares servers with the existing mobile and PC versions, and linked accounts keep their progress. Crossplay covers co-op and PvP as well as account progression.',
  },
  {
    question: 'Does ARES support controllers?',
    answer:
      'The Steam version officially supports gamepads and customizable key mapping. Mobile controller support is unconfirmed; the official pages we checked describe gamepad support as a Steam/PC feature.',
  },
  {
    question: 'How big is the ARES download?',
    answer:
      'The PC version requires 25 GB of storage, according to the official Hive minisite. The mobile install size is unconfirmed; a community report says roughly 1.5 to 2 GB, but check your store listing for the current figure.',
  },
  {
    question: 'Is ARES free to play, and is it pay-to-win?',
    answer:
      'It is free to play with in-app purchases, including summon tickets, materials and cosmetic packages. Paying speeds up progression, and the summon system has guarantees, but community guides argue that execution matters more than the roster. There is no official statement either way on pay-to-win.',
  },
  {
    question: 'Is ARES an MMO, and does it have multiplayer?',
    answer:
      'The Steam store tags it as MMO and Massively Multiplayer. It has co-op raids, the 30-player Giganto Machia raid, 4v4 Phobos Battlefield PvP and the cross-server Spacetime Rift. The campaign is still playable solo.',
  },
  {
    question: 'Where do I redeem ARES codes?',
    answer:
      'Use Menu, then Settings, then Account, then Register Coupon in game, or the official portal at coupon.withhive.com/3284. Claim the reward from your mailbox and tap Refresh if it does not appear immediately.',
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
