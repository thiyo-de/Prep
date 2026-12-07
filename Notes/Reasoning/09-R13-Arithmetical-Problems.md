# R13 — 🧮 Arithmetical Problems | கணிதத் தர்க்கக் கணக்குகள்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

A word problem hides a numerical relationship inside a sentence. Your first job is to translate the relationship, not to guess an operation from one keyword. “More” can describe the larger amount even when subtraction is needed to find the smaller one.

**தமிழில்:** வாக்கியத்தில் கொடுத்த அளவுகளுக்குள்ள தொடர்பை முதலில் எழுது. “அதிகம்” என்ற சொல் இருப்பதால் மட்டும் கூட்டக் கூடாது. கேட்கப்பட்ட அளவு எது என்பதைப் பாருங்கள்.

**Prerequisites:** addition/subtraction, multiplication/division, fractions, and [R03 operation order](08-R03-Symbols-and-Notations.md). Here x means an unknown quantity. An equation says two descriptions have the same value.

| Word | Tamil | Translation |
|---|---|---|
| Total | மொத்தம் | Add compatible amounts |
| Difference | வித்தியாசம் | Larger minus smaller |
| Twice / thrice | இருமடங்கு / மும்மடங்கு | 2x / 3x |
| Remaining | மீதம் | Starting amount minus amount used |
| Rate | ஓர் அலகுக்கான அளவு | Quantity per unit, such as rupees per pen |
| Consecutive | அடுத்தடுத்து வரும் | x, x+1, x+2 for consecutive integers |
| Constraint | நிபந்தனை | A rule the answer must satisfy |

### 1.1 Master Architecture Flowchart — Word-Problem Equation & Shortcut Engine

```text
+--------------------------------------------------------------------------+
| STEP 1: CLASSIFY THE ARITHMETICAL ARCHETYPE IMMEDIATELY                  |
|   |- Ages          -> Constant age difference; ratio shifts across years |
|   |- Heads & Legs  -> 4-legged count = (Legs - 2*Heads) / 2              |
|   |- Handshakes    -> n*(n-1)/2 (mutual) vs. n*(n-1) (gifts/cards)       |
|   |- Monkey Climb  -> Last jump reaches top cleanly without slipping!    |
|   |- Cuts/Pieces   -> Cuts = Pieces - 1; 3D cube cuts = (x-1)+(y-1)+(z-1 |
+--------------------------------------------------------------------------+
| STEP 2: CHOOSE DIRECT FORMULA OR CLEAN ONE-VARIABLE MODEL                |
|   |- Define "x" at present age or smallest unit (avoid 3-variable sprawl |
|   |- Check parity/divisibility constraints from options when ratios appe |
+--------------------------------------------------------------------------+
| STEP 3: VERIFY TIMELINE & BOUNDARY OFFSETS                               |
|   |- Subtract last net climb BEFORE dividing remaining height by net gai |
|   |- Double-check "years ago" vs. "years hence" and sum vs. individual   |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** identify the requested quantity → label quantities and units → translate every condition → solve → substitute back into the original words. A solution matching only the total but failing the difference is wrong. Check whether counts must be non-negative integers.

No separate factual GK is required. Know 1 hour = 60 minutes, 1 km = 1,000 m, 1 kg = 1,000 g and 1 rupee = 100 paise. Convert before combining units. These are numerical relationships, not a replacement for the detailed Maths chapters on percentages, ratios or work.

**Recall map:** words → labelled quantities → equation → calculation → unit → all-condition check.

## 3. 📝 Translating totals, differences and rates

Let the smaller value be x. If the difference is d, the larger is x+d. For total S: x+(x+d)=S, so smaller=(S−d)/2 and larger=(S+d)/2. This formula applies to **two quantities** with a known total and difference; it does not solve three unknown amounts.

For equal-price items: total cost = count × unit price. “A is 5 more than B” means A=B+5; if A is known, B=A−5.

**தமிழில்:** சிறிய அளவு x என்றால் பெரிய அளவு x+d. ஒரே விலை என்ற நிபந்தனை இருந்தால்தான் மொத்த விலையை எண்ணிக்கையால் வகுத்து ஒரு பொருளின் விலையைக் காணலாம்.

### 🪜 Five worked models

#### Model 1

**Question:** Ravi has 12 pens, five more than Meena. How many has Meena?

1. Write Ravi = Meena + 5.
2. Meena = 12 − 5.
3. **Answer: 7 pens**

**Check / trap:** 7+5 restores Ravi’s 12; “more” did not mean add to 12.

#### Model 2

**Question:** Two amounts total 46 and differ by 8. Find both.

1. Let smaller=x, larger=x+8.
2. 2x+8=46; 2x=38; x=19.
3. **Answer: 19 and 27**

**Check / trap:** 19+27=46 and 27−19=8.

#### Model 3

**Question:** Four identical notebooks cost ₹96. What do seven cost at the same unit price?

1. Unit price = 96÷4 = ₹24.
2. Seven cost 7×24.
3. **Answer: ₹168**

**Check / trap:** Same unit price is required; bulk discounts were not supplied.

#### Model 4

**Question:** A number plus three times itself is 52. Find the number.

1. x+3x=52 combines four copies of x.
2. 4x=52; divide by 4.
3. **Answer: 13**

**Check / trap:** 13+39=52; “three times” is not “plus three”.

#### Model 5

**Question:** Two whole-number counts total 21 and differ by 4. Find them.

1. Smaller=(21−4)/2=8.5; larger=12.5.
2. These solve the equations over real numbers but are not whole-number counts.
3. **Answer: No valid whole-number solution**

**Check / trap:** Do not round: rounding breaks at least one condition.

## 4. ⏳ Ages, transfers and consecutive values

An age difference stays constant as both people age, but an age ratio usually changes. After t years, add t to **each** present age. A transfer within a closed group preserves the combined total: the giver loses exactly what the receiver gains. For consecutive even/odd integers use x, x+2, x+4.

**தமிழில்:** இருவருக்கும் ஒரே ஆண்டுகள் கூடுவதால் வயது வித்தியாசம் மாறாது. ஒருவரிடமிருந்து மற்றவருக்கு கொடுக்கும்போது மொத்தம் மாறாது; இரு பக்கங்களிலும் மாற்றத்தை எழுது.

### 🪜 Five worked models

#### Model 6

**Question:** A mother is 32 and her child is 8. After how many years will she be three times the child’s age?

1. Write 32+t=3(8+t).
2. 32+t=24+3t; 8=2t.
3. **Answer: 4 years**

**Check / trap:** Then ages are 36 and 12; ratio 3:1.

#### Model 7

**Question:** Two present ages total 40. What will their total be after 5 years?

1. Each of two people gains 5 years.
2. New total=40+2×5.
3. **Answer: 50 years**

**Check / trap:** Adding only 5 misses one person.

#### Model 8

**Question:** A has 18 marbles and B has 10. How many must A give B to equalise them?

1. After transfer t: A=18−t, B=10+t.
2. 18−t=10+t gives 2t=8.
3. **Answer: 4 marbles**

**Check / trap:** Both finish with 14; transferring the full difference would reverse the imbalance.

#### Model 9

**Question:** Three consecutive integers total 72. Find them.

1. Use x, x+1, x+2.
2. 3x+3=72; 3x=69; x=23.
3. **Answer: 23, 24, 25**

**Check / trap:** Their sum is 72, and each gap is 1.

#### Model 10

**Question:** Three consecutive positive odd integers total 63. Find them.

1. Use x, x+2, x+4 with x odd.
2. 3x+6=63; x=19.
3. **Answer: 19, 21, 23**

**Check / trap:** Consecutive odd numbers differ by 2, not 1.

## 5. 📏 Units, grouping and condition checks

Convert to one unit before adding or comparing. For an interval divided into equal gaps, number of endpoints = gaps+1 **when both endpoints are counted**. For heads/legs questions, state the allowed animal types; otherwise extra possibilities can make the answer non-unique.

For “how many containers are needed”, round a positive fractional container count **up** only when every item must fit and partial last containers are permitted. Never round an equality solution casually.

**தமிழில்:** அலகுகளை முதலில் ஒன்றாக்கு. இடைவெளிகளின் எண்ணிக்கையும் கம்பங்களின் எண்ணிக்கையும் வேறு. கணக்கில் கண்ட விடை பொருட்களின் எண்ணிக்கையாகவும் சாத்தியமாக இருக்க வேண்டும்.

### 🪜 Five worked models

#### Model 11

**Question:** Add 2 kg 350 g and 750 g.

1. Convert the first amount to 2,350 g.
2. 2,350+750=3,100 g.
3. **Answer: 3 kg 100 g**

**Check / trap:** Do not add 2 and 750 as if they shared a unit.

#### Model 12

**Question:** A 30 m straight fence has a post every 5 m, including both ends. How many posts?

1. 30÷5=6 gaps.
2. Six gaps have seven boundary posts.
3. **Answer: 7 posts**

**Check / trap:** Positions 0,5,10,15,20,25,30 verify the answer.

#### Model 13

**Question:** Only chickens and goats are present: 12 heads and 34 legs. Find goats.

1. If all 12 were chickens, legs=24; each goat adds 2.
2. Extra legs=34−24=10; goats=10÷2.
3. **Answer: 5 goats and 7 chickens**

**Check / trap:** 5×4+7×2=34; the two-type condition is essential.

#### Model 14

**Question:** A bus leaves at 09:45 and travels for 2 h 35 min without a time-zone change. Arrival?

1. Add 2 hours to get 11:45.
2. Add 35 minutes: 12:20.
3. **Answer: 12:20**

**Check / trap:** Minutes carry at 60, not 100.

#### Model 15

**Question:** Pack 53 balls into boxes of capacity 8, keeping every ball. Minimum boxes?

1. Six boxes hold 48, leaving 5.
2. A seventh box holds the remainder.
3. **Answer: 7 boxes**

**Check / trap:** 53÷8=6.625; six boxes cannot hold all balls.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. A has 17 stamps, 6 more than B. Find B.

2. Two numbers total 64 and differ by 10. Find them.

3. Five pens cost ₹75 at a fixed unit price. Cost of eight?

4. A number and twice itself total 45. Find it.

5. Ages 30 and 10: after how many years will the first be twice the second?

6. A has 25 and B has 13 tokens. Transfer from A to B to equalise?

7. Three consecutive integers total 105. Find them.

8. Convert 1.5 km plus 250 m to metres.

9. Posts every 4 m along a 20 m straight line, both ends included: how many?

10. Only goats and chickens: 10 heads, 28 legs. How many goats?

### Answers and reasons

1. 11; 17−6.

2. 27 and 37; (64−10)/2=27.

3. ₹120; 75÷5×8.

4. 15; 3x=45.

5. 10; 30+t=20+2t.

6. 6; the difference 12 is reduced by 2 per token transferred.

7. 34,35,36.

8. 1,750 m.

9. 6; five gaps plus one.

10. 4; (28−20)/2.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Two values total 30 and differ by 6. Find the larger.

2. Six equal-price items cost ₹42. Unit price?

3. Three people’s ages total 60. Total after 2 years?

4. Add 500 g and 1 kg.

5. Fit 25 books into boxes holding at most 6 each. Minimum boxes?

### Answers and reasons

1. 18; (30+6)/2.

2. ₹7.

3. 66; add 2 to each person.

4. 1,500 g.

5. 5; four hold only 24.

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

**Scope:** Covers the R13 checklist’s quantities, basic-operation reasoning, units and conditions. Percentages, work rates, interest and geometry require their detailed Maths lessons; do not use this chapter as a substitute for those.

**Next in the notes sequence:** R02 — Blood Relationships.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Arithmetical Problems Quality Checklist

Confirm your setup and arithmetic accuracy with these 10 rapid checks:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Constant Age Gap** | Verify the difference between any two people remains constant across past, present, and future anchors. | [ ] |
| **2** | **Present-Anchor Alignment** | Confirm whether a ratio belongs to *ago*, *present*, or *hence* before multiplying total/age sums. | [ ] |
| **3** | **Heads & Legs Formula** | For 2-legged and 4-legged groups: four-legged = $(L - 2H)/2$; cross-check sum of heads and legs. | [ ] |
| **4** | **Handshakes vs. Gifts** | Use $n(n-1)/2$ when two people share one event (handshake/match) and $n(n-1)$ for one-way gifts/messages. | [ ] |
| **5** | **Monkey / Snail Last Jump** | Always reserve the final upward jump before computing full net-gain cycles, then add 1 final step. | [ ] |
| **6** | **Chain / Ladder / Pole Cuts** | Pieces along 1D line $= \text{cuts} + 1$; check circular ring cuts ($\text{cuts} = \text{pieces}$). | [ ] |
| **7** | **Incorrect Operation Recovery** | Compute the original intended number $N$ cleanly before applying the correct operation (e.g. mistake recovery). | [ ] |
| **8** | **Excess & Deficit Equations** | Balance total fixed value across two distributions (e.g., extra/leftover coins per person). | [ ] |
| **9** | **Coin Value vs. Coin Count** | Multiply denomination ratio by count ratio cleanly before equating total rupees/paise value. | [ ] |
| **10** | **Back-Substitution Check** | Plug your solved integer back into the narrative sentences to verify all conditions hold simultaneously. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Arithmetical Problems to Blood Relationships

- **From [Chapter 09 (R13): Arithmetical Problems](09-R13-Arithmetical-Problems.md) -> [Chapter 10 (R02): Blood Relationships](10-R02-Blood-Relationships.md):** Decoding multi-clause relational sentences accurately is just as critical in family-tree construction as in age and ratio puzzles.
- **Carry Forward:** Anchor every timeline and relationship statement cleanly before chaining steps.
