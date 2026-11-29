---
title: "Chrono CCG Cards & Keywords: Combat, Chain and Timelines"
description: "A complete reference to Chrono CCG card types and keywords: Agents, Actions, Divers, Timelines, combat order, the Chain, and every keyword explained in detail."
category: "Reference"
version: "1.0"
updated: "2026-11-30"
date: "2026-11-30"
keywords:
  - "chrono ccg cards"
  - "chrono ccg card list"
  - "chrono ccg keywords"
  - "chrono ccg combat"
  - "chrono ccg rules"
related:
  - beginner-guide
  - deck-building-guide
  - best-decks-meta-guide
  - faq-release-platforms-codes
sources:
  - tier: "Official"
    title: "Chrono CCG — Official Rules: Keywords and Definitions"
    url: "https://playchrono.com/rules"
    date: "2026-11-30 (accessed)"
    text: "The official rules define card types, zones, combat order, the Chain, and the full keyword list: Play/Enter, Chain, Give, Grant, Last Gasp, Paradox, Phase, Overflow, Rewind, Sacrifice, Blitz, Breakdown, Cleave, Confront, Evasive, Fervor, Flourish, Heal, Overpower, Rejuvenate, Refresh, Revive, Siphon, Sprout, Surge, Bleed, Decay, Delay, Disarm, Erase, Exposed, Mute, Temporary and Transient."
  - tier: "Official"
    title: "Chrono CCG — Cards collection"
    url: "https://playchrono.com/collections/cards"
    date: "2026-11-30 (accessed)"
    text: "The official card collection is the reference for browsing the current card pool and checking each card's Syndicate and text before building around a keyword."
  - tier: "Official"
    title: "Chrono CCG — Steam store page (app 4221310)"
    url: "https://store.steampowered.com/app/4221310/Chrono_CCG/"
    date: "2026-11-30 (accessed)"
    text: "The store page explains the two headline systems: Agents Immortalize into stronger forms mid-match, and cards can Shift the Timeline to change the rules for both players."
---

# Chrono CCG Cards & Keywords Explained: Combat, Chain and Time

Chrono CCG has five card types and a keyword vocabulary that decides most games. This reference explains what each card type does, how combat and the Chain resolve, and what every keyword means — using the official rules as the source, so you can read any card without guessing.

## The five card types

**Agents** are permanents. They stay on the board until destroyed, they have Strength and Durability, and they can attack, block and Activate. Every non-token Agent can Immortalize. You may have at most six Agents in play; if the board is full, you must Erase an allied Agent before playing another. Playing an Agent always passes priority.

**Actions** are one-shot effects. They come in three speeds. **Slow** Actions can only be played outside combat when the Chain is empty. **Fast** Actions can be played in combat or with a Chain active, and they enter the Chain. **Immediate** Actions can be played at any time, never enter the Chain, and never pass priority.

**Divers** are the two Agents that define a deck. They start in the Diver Zone, and each may be played once per game as though it were in your hand. They are not part of the 40-card main deck.

**Timelines** are not cards in your deck. They are the rules layer: when an effect Shifts to a Timeline, that Timeline's effects become active, and only the top Timeline in the Timeline Stack applies.

**Tokens** are Agents or Actions created by other cards. Token Agents do not Immortalize, which matters when a deck's plan depends on flipping an Agent.

## Zones and limits

- **Deck:** 42 cards including the two Divers; 40 main-deck cards.
- **Hand:** maximum 10 cards. If you would draw at 10, the drawn card is Erased.
- **Board:** maximum 6 Agents.
- **Diver Zone:** your two Divers, face up, each playable once.
- **Graveyard:** destroyed Agents and resolved Actions.
- **Energy:** crystals refresh each round; up to three unspent crystals carry into the Energy Reserve, usable only for Actions.
- **Core:** starts at 20 Durability and can be healed up to 50. At 0, that player loses.

## Combat order

Combat resolves **left to right**. An attacking Agent strikes its blocker and reduces Durability by its Strength; the blocker then strikes back if it survives. Keywords modify this sequence:

- **Blitz** strikes before the blocker.
- **Delay** strikes after the opponent (and replaces Blitz).
- **Cleave** also strikes the Agents to the left and right of the blocker.
- **Overpower** sends excess damage beyond the blocker's Durability to the enemy Core.
- **Evasive** can only be blocked by other Evasive Agents.
- **Confront** lets an Agent choose which enemy Agent blocks it.
- **Exposed** lets enemy Agents choose it as a blocker.

When multiple effects need to identify the **Strongest** or **Weakest** Agent, the rules use a deterministic order: highest (or lowest) Strength, then Durability, then Power cost, then the most recent to enter play. That order matters for cards that buff the weakest Seedling or destroy the strongest Agent.

## The Chain in practice

When a Slow or Fast Action is played, it enters the Chain and priority passes. The opponent may add a Fast Action; priority passes back. When both players pass consecutively, the Chain resolves **from the most recently played effect backward**. Immediate Actions and unmarked Agent effects resolve outside the Chain.

This is why "response speed" is a real deck-building resource. A deck full of Slow Actions cannot interact during combat. A deck with Immediate Actions can answer a lethal attack without ever giving the opponent a chance to respond.

## Neutral keywords

- **Play / Enter:** Play triggers when the Agent is played from hand; Enter triggers when it enters play from anywhere, including the graveyard or a created token.
- **Chain (C):** the effect enters the Chain and passes priority.
- **Give:** the Agent gains the keyword until Round End.
- **Grant:** the Agent gains the keyword until destroyed.
- **Last Gasp:** triggers when the Agent is destroyed.
- **Paradox:** active if any Agents in play share the exact same name.
- **Phase:** the Agent is treated as removed for the round but keeps its board space; it phases in at the next Round Start in the same state.
- **Overflow:** triggers if you try to add energy to the Reserve and cannot.
- **Rewind:** returns the Agent to its owner's hand.
- **Sacrifice X:** pay X Core Durability to trigger the effect.

## Positive keywords

- **Blitz:** strikes before the blocker.
- **Breakdown X:** triggers when your Core has X or less Durability.
- **Cleave:** also strikes the Agents beside the blocker.
- **Confront:** may choose the enemy Agent that blocks it.
- **Evasive:** only other Evasive Agents can block it.
- **Fervor:** when it survives damage, grant +1/+1.
- **Flourish:** grant +1/+1.
- **Heal:** restore Durability to an Agent or Core (Cores cap at 50).
- **Overpower:** excess combat damage hits the enemy Core.
- **Rejuvenate:** heal to full at Round Start.
- **Refresh:** remove Depleted.
- **Revive:** return from the graveyard to play.
- **Siphon:** when it strikes or deals damage with an effect, heal your Core for that amount.
- **Sprout X:** create X 1/1 Seedling tokens; if the board is full, grant your weakest Seedling +1/+1 instead.
- **Surge:** gain an attack token if you do not already have one.

## Negative keywords

- **Bleed X:** the Agent takes X damage at Round End.
- **Decay:** grant the Agent -1/-1.
- **Delay:** always strikes after the opponent; replaces Blitz.
- **Disarm:** set Strength to 0 until Round End.
- **Erase:** remove the card from the game.
- **Exposed:** enemy Agents may choose it as a blocker.
- **Mute:** remove all text and stat changes; a Muted Agent has no name.
- **Temporary:** destroyed at Round End or when it strikes.
- **Transient:** discarded from hand at Round End.

## Activate and Deplete

Some Agents have an **Activate** ability usable whenever that player could play a Fast Action. Activating **Depletes** the Agent: it can no longer Activate, Attack or Block, and it refreshes at Round End. Depletion is a cost in tempo, not just text: tapping your only blocker can lose the game even if the ability drew two cards.

## Common rules interactions

Three interactions decide more games than any others. First, **Deplete versus combat**: if an Agent is already in combat when it becomes Depleted, it still completes that combat. Depleting a blocker after attackers are declared does not save the attack; the damage still happens.

Second, **Chain versus Immediate**: an Immediate Action does not pass priority, so the opponent cannot respond to it with a Fast Action while it is resolving. If a card says Immediate, it is the cleanest answer to a lethal Chain, and it is also the reason some effects cannot be "countered" in the usual sense.

Third, **Timeline stacking**: only the top Timeline applies. If both players can Shift, the last Shift in the Timeline Stack wins the rules layer. A player who Shifts first is not "locking in" the rules; they are inviting the opponent to overwrite them. Hold a Shift when the opponent can punish it, and Shift when the new rules break their current line rather than merely helping yours.

A fourth interaction worth memorizing is **Paradox**: it is active whenever any Agents in play share the exact same name. Decks that copy or revive Agents can accidentally turn on their own Paradox effects, and decks that rely on named Agents can turn on the opponent's. Check the board before you commit to a line that depends on names.

## Reading a card correctly

When you look at a new card, check four things in order: its **Syndicate** (is it legal with your Divers?), its **type** (Agent or Action, and which speed), its **timing** (does it enter the Chain or resolve immediately?), and its **condition** (does it need an Immortalize trigger, a specific Timeline, or a board state?).

Most card evaluation mistakes in Chrono CCG come from the fourth question. A card that looks strong in isolation may require a board or Timeline you cannot reliably produce. The cards collection page is the authoritative place to confirm the exact text before you build around it.

Related guides: [beginner guide](/guides/beginner-guide), [deck-building guide](/guides/deck-building-guide), [best decks and meta](/guides/best-decks-meta-guide).
