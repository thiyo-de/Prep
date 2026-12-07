# R11 — 🪑 Ranking, Arrangements & Puzzles | தரவரிசை அமர்வு மற்றும் புதிர்கள்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **25 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

An arrangement assigns distinct people/items to positions while satisfying every clue. Ranking numbers positions; seating adds the person’s facing; scheduling may add days, colours or jobs. Write a small table rather than trying to remember all conditions.

**தமிழில்:** ஒவ்வொரு நபரையும் ஒரு இடத்தில் வைத்து எல்லா நிபந்தனைகளையும் ஒரே நேரத்தில் சரிபார்க்க வேண்டும். இடது/வலது என்பது முகம் நோக்கும் திசையைச் சார்ந்தது.

**Terms:** rank = இடவரிசை; adjacent = அடுத்தடுத்த; immediately = இடையில் யாருமின்றி; opposite = நேரெதிர்; constraint = நிபந்தனை; elimination = பொருந்தாத வாய்ப்பை நீக்குதல்; unique = ஒரே தீர்வு.

Unless stated otherwise, examples use distinct people, one person per seat and no tied ranks. “A is left of B” need not mean immediately left. “Between” may allow gaps unless the wording fixes adjacency.

### 1.1 Master Architecture Flowchart — Rank Formula & Seating Anchor Engine

```text
+--------------------------------------------------------------------------+
| MODULE A: LINEAR RANKING & OVERLAP FORMULAS                              |
|   |- Total Persons (Single)    : T = Left + Right - 1                    |
|   |- Opposite Rank Lookup      : Right = T + 1 - Left                    |
|   |- Between (Non-Overlapping) : When L + R < T -> Mid = T - (L + R)     |
|   |- Minimum Total (Overlap)   : When L + R > T + 1 -> Min = L + R - Mid |
+--------------------------------------------------------------------------+
| MODULE B: INTERCHANGE RANK SHORTCUT                                      |
|   |- New position of A' + Old position of B - 1 = Total (instant check!) |
+--------------------------------------------------------------------------+
| MODULE C: LINEAR / CIRCULAR SEATING & FLOOR PUZZLES                      |
|   |- Lock FIXED / EXTREME clues first ("A sits at extreme left / 4th flo |
|   |- Split Left/Right carefully: Inside center -> L=CW, R=CCW; Outside f |
|   |- Check "who / whom" vs. "and / but" connector rules strictly!        |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** identify row/circle/table and facing → number slots → place fixed clues and linked blocks → branch only where needed → reject branches failing any clue → answer only what all surviving branches agree on. A full arrangement can be non-unique while one requested relation is fixed.

Support knowledge: counting, left/right, and the distinction between position from an end and number of people between. No external GK is needed. Never use a name to infer gender, profession or position.

Use a tick or cross in your working table, not in the mastery checklist until your own solving is verified.

## 3. 🔢 Ranks, totals and people between

For one person ranked L from the left and R from the right, total N=L+R−1: that person was counted twice. In N places, right rank=N−left rank+1. For two known left ranks p and q, people strictly between=|p−q|−1.

If A’s left rank and B’s right rank are given, you cannot use L+R−1 as the total: those ranks refer to different people. Convert both to the same end when N is known.

**தமிழில்:** L+R−1 என்ற சூத்திரம் ஒரே நபரின் இரு முனை வரிசைகளுக்கே. இரு நபர்களுக்கு பயன்படுத்தாதே.

### 🪜 Five worked models

#### Model 1

**Question:** Ravi is 7th from left and 9th from right. Total people?

1. Both ranks refer to Ravi.
2. N=7+9−1.
3. **Answer: 15**

**Check / trap:** Subtract Ravi’s double count once.

#### Model 2

**Question:** In a row of 25, Meena is 8th from left. Rank from right?

1. Opposite-end rank=N−L+1.
2. 25−8+1=18.
3. **Answer: 18th**

**Check / trap:** The endpoints count as positions.

#### Model 3

**Question:** A and B are 4th and 11th from left. How many between?

1. Distance in rank=11−4=7.
2. Exclude one endpoint gap: 7−1.
3. **Answer: 6**

**Check / trap:** Do not count A or B.

#### Model 4

**Question:** N=20; A is 5th from left, B is 4th from right. People between?

1. B’s left rank=20−4+1=17.
2. 17−5−1=11.
3. **Answer: 11**

**Check / trap:** Convert to the same reference end first.

#### Model 5

**Question:** A is 3rd from left. After swapping seats with B, A is 10th from left. What was B’s original left rank?

1. A moves into B’s old seat.
2. A’s new rank identifies that seat.
3. **Answer: 10th**

**Check / trap:** The row total cannot be inferred from these two ranks alone.

## 4. ➡️ Linear rows and linked blocks

For a north-facing row, left/right match the page. For a south-facing person, their left is page-right and their right is page-left. Write facing beside each person if mixed.

Treat “B immediately right of A” in an all-north row as block [A B]. “Two people between” means position difference 3. End seats have only one neighbour.

**தமிழில்:** வரிசையை இடமிருந்து வலமாக 1,2,3 என்று எண்ணுங்கள். தெற்கு முகம் பார்த்தவரின் இடப்பக்கம் பக்கத்தின் வலப்பக்கம் ஆகும்.

### 🪜 Five worked models

#### Model 6

**Question:** North-facing row, page order A B C D. Who is immediately right of B?

1. North-facing right means page-right.
2. The next position after B is C.
3. **Answer: C**

**Check / trap:** Do not skip a seat.

#### Model 7

**Question:** Same page order A B C D, all facing south. Who is immediately left of B?

1. South-facing left means page-right.
2. C occupies the next seat page-right of B.
3. **Answer: C**

**Check / trap:** Facing changes relative language, not the printed seat order.

#### Model 8

**Question:** Four north-facing people: A is at the left end; B immediately right of A; C is left of D. Find the order.

1. Place A,B in slots 1,2.
2. Remaining slots 3,4 must hold C before D.
3. **Answer: A B C D**

**Check / trap:** Check all three clues, not just the first block.

#### Model 9

**Question:** Six north-facing people; A at slot 2, B has exactly two people between it and A. Which slot can B occupy?

1. Required difference is 3.
2. Candidates 2−3=−1 or 2+3=5; only 5 is a valid slot.
3. **Answer: Slot 5**

**Check / trap:** Two between means three positions apart.

#### Model 10

**Question:** Three north-facing people A,B,C. A is somewhere left of B. Is C’s position fixed?

1. Possible orders include A B C, A C B, C A B.
2. C appears in different slots without breaking the clue.
3. **Answer: No**

**Check / trap:** Do not turn “left of” into “immediately left”.

## 5. ↔️ Parallel rows and opposite seats

Use matching columns for opposite seats. In these models the top row faces south and the bottom faces north:

```text
Page columns     1   2   3
Top, faces S     A   B   C
                 ↕   ↕   ↕
Bottom, faces N  P   Q   R
```

Opposite is across rows in the same column. Top person’s right is toward a smaller column; bottom person’s right is toward a larger column. Do not copy one row’s left/right rule to the other.

**தமிழில்:** எதிரெதிர் அமர்வில் ஒரே column-இல் உள்ளவர்கள் நேரெதிர். முகத்திசை மாறுவதால் இரு வரிசைகளிலும் இடது/வலது கணக்கு மாறும்.

### 🪜 Five worked models

#### Model 11

**Question:** In the displayed rows, who faces B?

1. B is top column 2.
2. Bottom column 2 contains Q.
3. **Answer: Q**

**Check / trap:** Opposite is not a diagonal.

#### Model 12

**Question:** Who is immediately right of top-row B?

1. B faces south, so right is page-left.
2. Top column 1 contains A.
3. **Answer: A**

**Check / trap:** C is B’s left, not right.

#### Model 13

**Question:** Who is immediately right of bottom-row Q?

1. Q faces north, so right is page-right.
2. Bottom column 3 contains R.
3. **Answer: R**

**Check / trap:** The top-row rule is reversed here.

#### Model 14

**Question:** Who faces the person immediately left of B?

1. B faces south: its left neighbour is C in column 3.
2. Across column 3 is R.
3. **Answer: R**

**Check / trap:** Resolve the inner relationship before “who faces”.

#### Model 15

**Question:** Swap P and R in the displayed arrangement. Who now faces A?

1. A stays in top column 1.
2. R moves to bottom column 1.
3. **Answer: R**

**Check / trap:** Update only the swapped seats, not their row’s facing.

## 6. ⭕ Circular seating and facing inward/outward

For a circle, explicitly choose a clockwise slot order. Facing centre: **left is clockwise, right anticlockwise**. Facing outward: reverse this. For even N, opposite is N/2 slots away. An odd number of equally spaced seats has no diametrically opposite seat.

In a circle with clockwise order A B C D E F, fixing A at the top only removes rotational duplicates; it does not add a clue about left/right. Reflection changes left/right and is not generally the same arrangement.

**தமிழில்:** மையத்தைப் பார்த்து அமர்ந்தவரின் இடப்பக்கம் clockwise. வெளியே பார்த்தால் வலப்பக்கம் clockwise. ஒரு நபரை anchor ஆக வைத்தாலும் மற்றவர்களின் தொடர்பு மாறாது.

### 🪜 Five worked models

#### Model 16

**Question:** Clockwise A B C D E F, all face centre. Who is immediately right of A?

1. Right is anticlockwise for inward facing.
2. Step one backward from A, wrapping to F.
3. **Answer: F**

**Check / trap:** B is clockwise and therefore A’s left.

#### Model 17

**Question:** Same circle. Who is immediately left of C?

1. Left is clockwise.
2. One step after C is D.
3. **Answer: D**

**Check / trap:** Use the specified facing.

#### Model 18

**Question:** Same six-seat circle. Who is opposite B?

1. Opposite means 3 slots away.
2. B → C → D → E clockwise.
3. **Answer: E**

**Check / trap:** Three steps, not three people strictly between.

#### Model 19

**Question:** Same clockwise order, all now face outward. Who is immediately right of A?

1. For outward facing, right is clockwise.
2. The next clockwise seat is B.
3. **Answer: B**

**Check / trap:** Seat order is unchanged; relative left/right changed.

#### Model 20

**Question:** Six inward-facing people: only A’s neighbours B and F are given, without saying which side. Is A’s right neighbour fixed?

1. Both clockwise A-B-…-F and A-F-…-B can fit.
2. The neighbour set is known, but sides are not.
3. **Answer: No; B or F**

**Check / trap:** Do not discard a reflected valid arrangement without a directional clue.

## 7. 🗂️ Grouping, scheduling and consistency

Make one row per person and one column per attribute, or slots for days. In a one-to-one assignment, each value is used exactly once. A “not” clue removes one pairing; it does not immediately identify another unless all other candidates are eliminated.

Record alternatives in separate branches. A cycle A before B before C before A is impossible in a linear schedule. If multiple valid solutions remain, report only the facts common to all of them.

**தமிழில்:** மறுப்பு நிபந்தனை ஒரு வாய்ப்பை மட்டுமே நீக்கும். முழு அட்டவணையைச் சரிபார்த்து தான் ஒரே தீர்வு என்று கூற வேண்டும்.

### 🪜 Five worked models

#### Model 21

**Question:** A,B,C present once each on Mon,Tue,Wed. A is before both others; B before C. Schedule?

1. A must occupy Monday.
2. B precedes C in the remaining days.
3. **Answer: Mon A, Tue B, Wed C**

**Check / trap:** The order satisfies every before relation.

#### Model 22

**Question:** A,B,C each wear one of red,green,blue, all different. A wears red; B does not wear blue. Find B and C.

1. Remove red from B and C because A uses it.
2. B cannot use blue, so B=green and C=blue.
3. **Answer: B green; C blue**

**Check / trap:** The all-different condition makes elimination decisive.

#### Model 23

**Question:** P,Q,R occupy three days once each. P is before R. Must Q be in the middle?

1. Schedules P Q R and Q P R both satisfy the clue.
2. Q has different positions in those schedules.
3. **Answer: No**

**Check / trap:** A before relation alone does not fix unrelated entries.

#### Model 24

**Question:** A before B, B before C, C before A in a single chronological order. Is a schedule possible?

1. Transitivity gives A before C from the first two clues.
2. The third demands the opposite relation.
3. **Answer: No; inconsistent clues**

**Check / trap:** Do not drop a clue to force an answer.

#### Model 25

**Question:** Four sessions P,Q,R,S fill slots 1–4. P at 2; Q immediately after P; S before P. Find the order.

1. P2 implies Q3. S before slot 2 must be S1.
2. Only slot 4 remains for R.
3. **Answer: S P Q R**

**Check / trap:** Re-read immediately after and before separately.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Same person 6th left and 8th right: total?

2. N=30, left rank 12: right rank?

3. Left ranks 3 and 9: between?

4. All south-facing, order P Q R. Who is Q’s right neighbour?

5. All north-facing, order P Q R. Who is Q’s left neighbour?

6. Clockwise A B C D, centre-facing. Right of A?

7. Same circle: opposite A?

8. Clockwise A B C D, outward-facing. Left of A?

9. A,B,C on day 1–3; C last, A before B. Order?

10. A before B. Does this force adjacency?

### Answers and reasons

1. 13;6+8−1.

2. 19.

3. 5.

4. P.

5. P.

6. D.

7. C.

8. D.

9. A B C.

10. No; other people may lie between.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Same person left 3,right 5: total?

2. Rank difference 6: people strictly between?

3. Inward-facing circle: left is clockwise or anticlockwise?

4. May two people occupy one seat in a one-person-per-seat puzzle?

5. One valid arrangement found: does that prove uniqueness?

### Answers and reasons

1. 7.

2. 5.

3. Clockwise.

4. No.

5. No; check remaining branches.

**Easy gate:** at least 4/5 is the existing 70% unaided threshold. Repair missed methods before harder practice; a short checkpoint does not prove timed mastery or full coverage of every exam variation.

## 📊 Revision and evidence

**தமிழில்:** விடையைப் பார்க்காமல் முயற்சி செய். தவறு வந்த படியை மட்டும் கண்டுபிடித்து சரிசெய். புரிந்த எடுத்துக்காட்டை, நீயாகத் தீர்த்த கேள்வி என்று கணக்கிடாதே.

| Evidence | Your record |
|---|---|
| Worked models studied | __ |
| Independent correct / total | __ |
| Checkpoint and help used | __ |
| Verified PYQ source and score | Exam/date/shift or book/page: __ |
| Timed set: correct, attempts, time | __ |
| Main error and repair | __ |
| 7-day unaided review | __ |
| 21-day unaided review | __ |

Use concept → models → unaided easy questions → verified PYQs → timed sets → retention checks within the existing plan. Do not add study hours or tick mastery solely because notes exist. Timing should follow your actual question difficulty and accuracy, not a universal seconds-per-question promise.

**Coverage:** Ranks, swaps, linear and parallel rows, inward/outward circles, basic grouping/scheduling and contradictions. For longer puzzles use the same table-and-branch method; a solved five-person example does not prove mastery of every larger puzzle.

**Next in the notes sequence:** R15 — Cubes & Dice.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Ranking & Arrangements Quality Checklist

Avoid off-by-one rank errors and Left/Right seating reversals with these 10 checks:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Minus-One Self-Count Rule** | Remember $T = L + R - 1$ removes double-counting the anchor person; add $+1$ back when subtracting from $T$. | [ ] |
| **2** | **Maximum vs. Minimum Overlap** | Always check whether the prompt asks for **Maximum** (separate) or **Minimum** (overlapping: $L + R - M - 2$) headcount. | [ ] |
| **3** | **Overlap Feasibility Guard** | Overlap works ONLY when both ranks exceed `Mid + 1`; otherwise Minimum overlap is impossible! | [ ] |
| **4** | **Facing Direction in Lines** | Verify whether row members face **North** (Right = right) or **South** (Right = your left), or mixed directions. | [ ] |
| **5** | **Circular Center vs. Outward** | Facing center: Right = Anti-clockwise, Left = Clockwise. Facing outward: Right = Clockwise, Left = Anti-clockwise. | [ ] |
| **6** | **Relative Pronoun "Who" vs. "And"** | "A sits 2nd left of B, **who** faces C" binds to **B**; "**and** faces C" binds to **A**. | [ ] |
| **7** | **Immediate vs. General Left** | Separate "immediately to the left of B" (adjacent) from "to the left of B" (any seat leftward). | [ ] |
| **8** | **Position Interchange Formula** | After swapping places, add Person 1's NEW rank + Person 2's OLD rank - 1 to recover Total instantly. | [ ] |
| **9** | **Branch Early on 2 Cases** | In complex puzzles, maintain at most 2 parallel grid sketches rather than erasing repeatedly; eliminate the contradictory branch cleanly. | [ ] |
| **10** | **Final Constraint Sweep** | Re-read EVERY single premise against your completed seating grid before answering the 3-5 linked questions. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Ranking & Puzzles to Cubes & Dice

- **From [Chapter 15 (R11): Ranking & Arrangements](15-R11-Ranking-Arrangements-and-Puzzles.md) -> [Chapter 16 (R15): Cubes & Dice](16-R15-Cubes-and-Dice.md):** Linear and circular positional mapping now expands into **3D spatial visualization**—tracking opposite faces, adjacent cube rotations, and painted sub-cube formulas.
