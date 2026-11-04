/**
 * Shared FAQ entries for the homepage and /faq.
 *
 * Rules: every answer must trace to a source in
 * `keyword-results/airframeultra-sources.md`. If only the community supports a
 * claim it is worded as community-reported; if nothing supports it, the answer
 * says the detail has not been announced.
 */
export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'When did Airframe Ultra come out?',
    answer:
      'Airframe Ultra released on November 5, 2026, according to the Steam store page.',
  },
  {
    question: 'How much does Airframe Ultra cost?',
    answer:
      'It is $12.99. The official devlog says it is 25% off for the first 14 days, which works out to $9.74 at launch.',
  },
  {
    question: 'What platforms is Airframe Ultra on?',
    answer:
      'It is available on Windows PC through Steam. No PlayStation, Xbox or Switch version has been announced, so console support should be treated as unconfirmed until the developer says otherwise.',
  },
  {
    question: 'Does Airframe Ultra have multiplayer?',
    answer:
      'Yes. The Steam store page lists split-screen and online multiplayer. The game is built around racing and fighting other racers rather than a solo campaign only.',
  },
  {
    question: 'Is there an Airframe Ultra demo?',
    answer:
      'Yes. The demo is a separate free Steam app (appid 3434860) that went live in January 2025. Official posts treated downloading the demo as the way into the open beta playtest — no sign-up or invite code was mentioned.',
  },
  {
    question: 'Does Airframe Ultra support crossplay?',
    answer:
      'Crossplay has not been announced. Only the PC version is confirmed, so there are no other platforms to play with yet.',
  },
  {
    question: 'Is Airframe Ultra Steam Deck verified?',
    answer:
      'No official Steam Deck rating had been published when this page was last checked. The store page lists Windows 10 64-bit as the supported OS, and the demo is the cheapest way to test performance on your own hardware.',
  },
];
