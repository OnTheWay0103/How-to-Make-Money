---
title: "MONOMOON Red Temple Puzzle Solutions: All 9 Codes"
description: "All nine MONOMOON Red Temple puzzle answers with the intended method: 503, 12, 616, 5297, 357, 64, 523, 097 and 9374, plus the entrance lift and rune wheel."
category: "Puzzle Solutions"
version: "1.0"
updated: "2026-12-04"
keywords: ["monomoon red temple", "monomoon red temple puzzle solutions", "monomoon red temple hints", "monomoon puzzle guide", "monomoon walkthrough", "monomoon 9 puzzles"]
related:
  - elevator-codes-guide
  - map-coordinates-guide
  - runes-translation-guide
  - beginner-guide
  - golden-feathers-locations
  - faq
sources:
  - tier: "Official"
    text: "MONOMOON is an exploration-driven puzzle game with no combat and no instructions; solving puzzles and uncovering secrets is the core loop — Steam store page, https://store.steampowered.com/app/3285880/ (fetched 2026-12-04)"
  - tier: "Community"
    text: "Red Temple entrance around (15,08); start from (13,07), activate the lift, teleport to the save point at (13,05), move up one screen and board before it leaves; rotate the door symbols 0–9 clockwise with the gap/0 at the top; puzzle answers 503, 12, 616, 5297, 357, 64, 523, 097, 9374 — yekpeak, https://yekpeak.com/monomoon-all-red-temple-puzzle-solutions/ (fetched 2026-12-04)"
  - tier: "Community"
    text: "Same nine codes with methods: horizontal lines, gaps between circles, intersecting lines (8×2=16), hidden digits, XOR, hidden digits again, recombined symbols, triangle-dot adjacency, and reuse of puzzles 4–6 — ninewiki, https://ninewiki.com/puzzle/monomoon-red-temple-puzzle-solutions/ (fetched 2026-12-04)"
  - tier: "Community"
    text: "Door groupings: Door 1 rooms 17,07/16,07/15,07 = 503/12/616; Door 2 rooms 15,06/16,06/17,06 = 5297/357/64; Door 3 rooms 17,05/16,05/15,05 = 523/097/9374 — gamesomg walkthrough, https://gamesomg.com/monomoon-walkthrough/ (fetched 2026-12-04)"
  - tier: "Community"
    text: "Puzzle 7 can look like 023 but 523 is the value that fills the slots; Puzzle 9 reuses second-floor panel numbers — warpnav, https://warpnav.com/monomoon-game-guide (fetched 2026-12-04)"
---

# MONOMOON Red Temple Puzzle Solutions: All 9 Codes

The Red Temple contains nine number puzzles split across three doors. The answers, in door order, are **503 / 12 / 616**, then **5297 / 357 / 64**, then **523 / 097 / 9374**. Enter each answer using the game's numeral glyphs, not ordinary digits, and hold the moon on the door to submit it.

These codes are community-sourced. MONOMOON gives no official answer key, and the in-game clues are deliberately indirect. The methods below explain why each answer works so you can verify it against the mural rather than copying a number blindly. Where sources disagree, this page says so instead of picking a winner.

## How to Reach the Red Temple

The temple is in the lower-center part of the map. Community sources place the entrance at **(15,08)** or **(16,08)**; the two numbers differ by one column depending on how the author reads the room edge, so treat the entrance as the **(15,08)–(16,08)** area rather than a precise single cell.

The approach uses a lift trick:

1. Start at **(13,07)**.
2. Activate the lift so it begins to move.
3. Teleport to the save point at **(13,05)**.
4. Move up one screen to around **(13,06)**.
5. Step onto the lift before it departs.

The point of the trick is that the lift does not wait for you to hold the mouse button the whole ride. By activating it, teleporting, and boarding from the upper side, you catch it on its route instead of trying to ride it from the start. A second entrance is blocked by a button and is described by community guides as a likely shortcut.

If the door will not open after you set the wheel, the community advice is to come back later. Some sources suggest the temple expects a specific late-game state, and forcing the wheel before that state can waste time.

## Opening the Rune Wheel Door

The temple door is a ring of symbols with one gap. The symbols are the game's numerals. Identify each by the number of dots beside it, then arrange them so the ring reads **0 through 9 clockwise**, with the gap or zero at the top.

Put differently: the top position is 0, and 1 through 9 follow clockwise around the ring. The dots are the calibration — they tell you which symbol is which even if you have not memorised the numeral glyphs. Once the ring is correct, hold the moon on the wall to open the door.

A community walkthrough describes a specific tap sequence from the starting state: **7, 1, 5, 4, 7, 8, 2, 3, 8, 9, 6, 9**. That sequence is an optimisation, not a requirement. The stable rule is "0 at the top, 1–9 clockwise." If the tap sequence does not work for you, solve the ring by dot count instead.

## All Nine Puzzle Answers

The table below groups the puzzles by the door that contains them. The "method" column is the intended derivation. Use it to check that you are looking at the right part of the mural.

| Door | Puzzle | Answer | Method |
|---|---|---|---|
| Door 1 | 1 | **503** | Treat the figures as three separate digits and count the horizontal lines in each |
| Door 1 | 2 | **12** | The chalk figure has value 0; count the twists or gaps between the circles (one source sums 1+2+2+1+2+2+2) |
| Door 1 | 3 | **616** | Count intersecting lines; the symmetrical second figure gives 8×2 = 16, producing 6 and 16 |
| Door 2 | 4 | **5297** | Each figure hides a numeral inside a square; extract the hidden digit from each |
| Door 2 | 5 | **357** | Apply XOR to each symbol pair: keep segments present in one symbol but not both |
| Door 2 | 6 | **64** | Same hidden-number method as Puzzle 4; the missing mural section is not needed |
| Door 3 | 7 | **523** | Light the wall, then combine three numeral symbols whose lines recreate the figure; the highlighted lines and buttons determine digit order |
| Door 3 | 8 | **097** | Light the wall; each triangle's dots count how many numeral lines are adjacent to that cell |
| Door 3 | 9 | **9374** | Light the wall; the three blank squares refer to second-floor Puzzles 4, 5, and 6. Reuse the appropriate digits in the required order |

The door groupings are useful because they tell you which three answers belong together. Door 1 is the three puzzles around rooms **17,07 / 16,07 / 15,07**. Door 2 is **15,06 / 16,06 / 17,06**. Door 3 is **17,05 / 16,05 / 15,05**. Each door has three lamps corresponding to its three nearby riddles; set the dials, then hold the moon on the door.

## Puzzle-by-Puzzle Notes

### Puzzle 1 — 503

Count horizontal lines in each of the three figures. The figures are digits, and the line count gives the digit value. The answer is three digits, so do not collapse it into a single number.

### Puzzle 2 — 12

The chalk figure is a zero. The rest of the puzzle is the spacing or twisting between circles. One community source sums the left-to-right gaps as 1+2+2+1+2+2+2 = 12. If your mural looks different, count the same feature consistently rather than switching methods halfway.

### Puzzle 3 — 616

Count intersecting lines. The symmetrical figure gives **8 × 2 = 16**, which is entered as the two digits **1 and 6** after the leading **6**. That is why the answer reads 616 rather than a single total.

### Puzzle 4 — 5297

Look inside each square. Each figure conceals a numeral in the negative space or internal lines. Enter the four hidden digits in order. This is the first four-digit answer, so keep every digit even if one looks like a zero.

### Puzzle 5 — 357

This is an XOR puzzle. Compare each pair of symbols and keep only the line segments that appear in one symbol but not the other. Each column produces one digit. If you are familiar with bitwise XOR, the logic is the same idea applied to drawn segments.

### Puzzle 6 — 64

Use the Puzzle 4 hidden-number method again. A community source notes that the missing mural section is unnecessary; you can derive both digits from what is visible. Do not wait for a piece of the wall to appear.

### Puzzle 7 — 523

Light the wall to reveal the working area. You need three numeral symbols whose combined lines recreate the displayed figure. The highlighted lines and the buttons determine the order. A community warning says **023** can look plausible, but **523** is the value that fills the slots correctly. If the door rejects 023, this is why.

### Puzzle 8 — 097

Light the wall. Each triangle contains dots that indicate how many numeral lines are adjacent to that cell. Identify the three numbers, then enter them including the leading zero. Dropping the zero gives the wrong input.

### Puzzle 9 — 9374

This is the puzzle with the most inconsistency across community sources. The method is consistent: light the wall, inspect the buttons and rectangles, and treat the three blank squares as references to Puzzles 4, 5, and 6 on the second floor. Reuse the appropriate digits in the order the room indicates.

The concrete code **9374** comes from community guides; at least one other guide describes only the method and does not publish a number. Treat 9374 as the best-supported community answer, not as an officially confirmed code. If a patch changes the panel, the derivation still works even if the number does not.

## What the Red Temple Rewards

The temple is not just a puzzle gallery. Community achievement lists tie the temple to the **Wand** relic at around **16,04**, and the temple is part of the broader relic and orb chain that feeds the third ending. The exact reward sequence is community-sourced; the official store page only confirms that secrets and deeper layers continue past the credits.

If you are working through the temple for completion rather than a specific door, clear the three doors in order. Door 1 teaches the counting logic, Door 2 introduces hidden digits and XOR, and Door 3 combines earlier answers. The difficulty curve is deliberate.

## Common Mistakes

**Entering Arabic numerals.** The panels expect the game's numeral glyphs. If a door has symbol slots, draw the glyph, not the digit.

**Dropping leading zeros.** **097** is not **97**. The same rule applies to coordinates and to any code with a zero in the tens place.

**Forcing Puzzle 9 from a single source.** The method is more reliable than the number. If 9374 fails after a patch, re-derive from Puzzles 4–6 rather than assuming the page is wrong.

**Ignoring the door lamps.** Each door's three lamps correspond to its three nearby riddles. If one lamp is unlit, you have not entered that puzzle's answer in the right slot.

**Treating the entrance coordinate as exact.** Community sources place the entrance at **(15,08)** or **(16,08)**. Search the lower-center area rather than refusing to move because the room number is off by one.

## What to Read Next

The [elevator codes guide](/guides/elevator-codes-guide) covers the sky-tower lift, the floor codes, and the 79 sequence. The [map and coordinates guide](/guides/map-coordinates-guide) explains the 29×18 grid and the numeral glyphs. The [runes and language guide](/guides/runes-translation-guide) covers the separate 26-rune alphabet. If you are still in the opening hours, start with the [beginner guide](/guides/beginner-guide).

The short version: open the ring with 0 at the top and 1–9 clockwise, then enter **503 / 12 / 616**, **5297 / 357 / 64**, and **523 / 097 / 9374** using the game's numeral glyphs. Learn the method behind each answer so a patch or a misread mural does not leave you stuck.
