# R21 — 🔍 Non-verbal Classification | உருவ வகைப்பாடு

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **10 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

Find the option that fails a common visual property shared by the others. Inspect geometry, number of parts, fill, orientation and inside/outside arrangement. A figure being drawn larger on the page is not a dependable rule unless size is part of the question.

**தமிழில்:** மற்ற எல்லா உருவங்களுக்கும் பொருந்தும் பண்பு எது? அதைப் பின்பற்றாத உருவம் எது? என்று கேள். ஒரு படத்தை மட்டும் வேறுபட்டதாகச் சொல்ல எந்தவொரு காரணமும் உருவாக்காதே.

**Vocabulary:** invariant = மாறாமல் இருக்கும் பண்பு; closed/open = மூடிய/திறந்த; polygon = நேர்க்கோட்டுப் பக்கங்களால் மூடிய வடிவம்; symmetry = சமச்சீர்; orientation = நோக்கும் திசை; component = தனிப் பகுதி.

```text
△   △   □   △
3   3   4   3   straight sides
```

This example uses side count, not position in the row. The square is the exception to the three-sided rule.

### 1.1 Master Architecture Flowchart — Visual Odd-One-Out Invariant Filter

```text
+--------------------------------------------------------------------------+
| STEP 1: SCAN FOUR FIGURES FOR A SHARED RULE (3 AGREE, 1 VIOLATES)        |
|   |- Priority 1 ROTATION INVARIANT : Are 3 figures just rotations of 1?  |
|   |    -> If 3 rotate identically and 1 is a MIRROR FLIP = ODD ONE OUT!  |
|   |- Priority 2 GEOMETRIC METRIC   : Equal division, parallel lines, ang |
|   |- Priority 3 ELEMENT COUNTS     : Dots/lines/vertices match or parity |
|   |- Priority 4 OPEN vs. CLOSED    : Symmetry axis, intersections, vowel |
+--------------------------------------------------------------------------+
| STEP 2: APPLY CHIRALITY (HANDEDNESS) CHECK ON ASYMMETRIC SHAPES          |
|   |- Rotate in 2D plane -> match thumb/arrow side; Mirror flip breaks it |
+--------------------------------------------------------------------------+
| STEP 3: VERIFY ALL 3 REMAINING FIGURES SHARE THE EXACT SAME RULE         |
|   |- Reject "looks weird" guesses unless 3 others obey one unified prope |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** compare all options using the same property → check that exactly one fails → test rotations/reflections if orientation is relevant → explain the three-or-more matching cases as well as the exception. If all satisfy the proposed rule, that rule cannot select an odd figure.

GK is not needed. Use basic definitions: a square has four equal sides and four right angles; a rectangle need not have equal adjacent sides; a rhombus has equal sides but need not have right angles. Do not infer exact lengths/angles from a distorted sketch; rely on explicit marks and conditions.

## 3. 📐 Geometry, closure and rotation-invariant properties

Start with stable properties: straight/curved boundaries, side count, closure, right angles, equal-side marks. Rotation preserves lengths, angles, closure and number of parts; reflection preserves those too, though it can change handedness. A rotated square is not an odd figure among squares merely because it looks like a diamond.

**தமிழில்:** சுழற்றினாலும் பக்க எண்ணிக்கை, நீளம், கோணங்கள் மாறாது. சாய்வாக வரையப்பட்ட square-ஐ வேறு வகை என்று நினைக்காதே.

### 🪜 Five worked models

#### Model 1

**Question:** Options are triangles A,B,D and square C. Under the common three-sided property, which is odd?

1. A,B,D each have 3 straight boundary sides.
2. C has 4.
3. **Answer: C**

**Check / trap:** State the shared rule, not merely “C looks different”.

#### Model 2

**Question:** Options A,B,C are closed polygons; D is a circle. Under “all boundary pieces are straight”, odd?

1. Every polygon has only straight sides.
2. The circle has a curved boundary.
3. **Answer: D**

**Check / trap:** Both are closed; closure would not distinguish them.

#### Model 3

**Question:** Three triangle outlines have all sides; D is the same outline with one entire side removed. Under closure, odd?

1. A complete triangle encloses a region.
2. D has an open boundary because a side is missing.
3. **Answer: D**

**Check / trap:** Do not mentally draw the absent side.

#### Model 4

**Question:** Four congruent squares are rotated by 0°,30°,45°,90°. Does the rule “is a square” identify an odd one?

1. All rotations preserve equal sides and right angles.
2. Each still satisfies the square definition.
3. **Answer: No**

**Check / trap:** A45° tilt alone is not a category change.

#### Model 5

**Question:** A,B,C are explicitly squares. D is explicitly a non-square rhombus. Under the common right-angle property, odd?

1. Squares have four right angles.
2. The specified non-square rhombus lacks that complete right-angle property.
3. **Answer: D**

**Check / trap:** The word non-square matters; a square is itself a kind of rhombus.

## 4. 🧩 Counts, nested relationships and orientation rules

Use a 3×3 key numbered 1–9 by rows. Corners are 1,3,7,9; edge middles 2,4,6,8; centre 5. A location rule can differ from a count rule; record both.

For whole-pattern orientation, compare all marks under one allowed transformation. Do not rotate each dot separately. These four examples show an L-shaped pattern and an altered handedness:

```text
A          B          C          D
X . .      X X X      . X X      . . X
X . .      X . .      . . X      . . X
X X .      . . .      . . X      . X X
```

A,B,C are rotations of A about the fixed grid centre. D is its vertical reflection and is not one of those rotations. No translation, stretching or independent marker movement is permitted in this comparison.

**தமிழில்:** உள்ளே/வெளியே உள்ள உருவங்களின் தொடர்பையும் பாருங்கள். ஒரே எண்ணிக்கையுள்ள புள்ளிகளின் அமைப்பு வேறுபடலாம்.

### 🪜 Five worked models

#### Model 6

**Question:** Dot counts are A2,B4,C6,D7. Under “even count”, odd?

1. 2,4,6 are divisible by 2.
2. 7 is odd.
3. **Answer: D**

**Check / trap:** A different unstated property should not override the specified one.

#### Model 7

**Question:** Single marks at cells A1,B3,C6,D9. Under “corner position”, odd?

1. 1,3,9 are corner cells.
2. 6 is the middle of the right edge.
3. **Answer: C**

**Check / trap:** All have one mark; count is not the deciding property.

#### Model 8

**Question:** A: circle inside square. B: square inside triangle. C: triangle inside circle. D: circle inside circle. Under “inner and outer shapes differ”, odd?

1. A,B,C use different shape types inside and outside.
2. D repeats circle in both roles.
3. **Answer: D**

**Check / trap:** Which shape is largest is not the stated rule.

#### Model 9

**Question:** In the four L-pattern grids above, rotations are allowed but reflections are not. Odd pattern?

1. Rotate all of A’s marks together: B and C occur at quarter/half turns.
2. D changes handedness and is not any of A’s four rotations.
3. **Answer: D**

**Check / trap:** Check the complete pattern; all four have the same mark count.

#### Model 10

**Question:** Four options each contain exactly 3 dots. Your proposed rule is “has 3 dots”. Can it identify a unique odd option?

1. All four satisfy the rule.
2. No option fails the proposed condition.
3. **Answer: No; inspect another supported property or report insufficient distinction**

**Check / trap:** Do not select the last option merely to supply an answer.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Three closed triangles and one open two-segment angle: odd under closure?

2. Three circles and one square: odd under curved boundary?

3. Counts 4,8,10,11: odd under evenness?

4. Cells 1,3,5,7: odd under corner placement?

5. Cells 2,4,6,9: odd under edge-middle placement?

6. Three outline shapes and one filled shape, with all other properties identical: odd under fill?

7. Does a 180° rotation change the number of dots?

8. Can every rhombus be assumed to have right angles?

9. Are all squares rectangles?

10. If two options fail your proposed common rule, has it isolated one odd figure?

### Answers and reasons

1. The open angle.

2. Square.

3. 11.

4. 5; centre.

5. 9; corner.

6. The filled shape.

7. No.

8. No.

9. Yes; all have four right angles.

10. No; refine using evidence or acknowledge ambiguity.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Should the rule be checked against every option?

2. Does a tilted square stop being a square?

3. Can same-count patterns have different orientations?

4. Is a reflection automatically an allowed rotation?

5. What if all options satisfy the proposed rule?

### Answers and reasons

1. Yes.

2. No.

3. Yes.

4. No.

5. It cannot identify an odd one.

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

**Boundary:** Geometry, position, count, fill, nesting and rotation/reflection distinctions are covered. Ambiguous visual sets can admit several properties; use explicit instructions and complete option context rather than claiming every odd-one-out has a universally unique interpretation.

**Next in the notes sequence:** R22 — Mirror & Water Images.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Non-Verbal Classification Quality Checklist

Pinpoint visual odd-one-out figures reliably without subjective guessing:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **3-Against-1 Invariant Rule** | Never pick an option merely because it looks different; verify an explicit rule shared by the other 3. | [ ] |
| **2** | **2D Rotation vs. Mirror Chirality** | Check whether 3 figures are pure plane rotations while the 4th is reflected (e.g., F/L/P/arrow handedness). | [ ] |
| **3** | **Side-to-Dot / Side-to-Line Link** | Compare internal element count to outer polygon sides (`n`, `n-1`, `n+1`, even vs. odd). | [ ] |
| **4** | **Equal vs. Unequal Partition** | Check if 3 shapes are divided into equal-area parts while 1 is divided unequally (or by diameter vs. chord). | [ ] |
| **5** | **Curved vs. Straight Lines** | Count straight line segments needed vs. curved boundaries (`circle/S/C` vs. `A/E/F/H`). | [ ] |
| **6** | **Direction Alignment (CW / CCW)** | Check arrow pointing sense (all pointing inward vs. 1 outward; 3 clockwise spirals vs. 1 CCW). | [ ] |
| **7** | **Intersection & Crossing Count** | Notice whether two overlapping figures intersect at 2 points in 3 options vs. tangent/disjoint in 1. | [ ] |
| **8** | **Interior vs. Exterior Placement** | Verify dot/mark location relative to shared overlap regions vs. single-shape zones. | [ ] |
| **9** | **Symmetry Axis Check** | Check mirror symmetry vs. asymmetry across 3 figures against 1 exception. | [ ] |
| **10** | **Cross-Check Against Deviating Figures** | Confirm the distinguishing property is visual/structural (for multi-rule sequence deviations, see `R26`). | [ ] |

---

## 🌉 Curriculum Forward Bridge — Non-Verbal Classification to Mirror & Water Images

- **From [Chapter 20 (R21): Non-Verbal Classification](20-R21-Non-Verbal-Classification.md) -> [Chapter 21 (R22): Mirror & Water Images](21-R22-Mirror-and-Water-Images.md):** Distinguishing genuine 2D rotations from mirror reflections in Classification is the exact skill needed next to master horizontal, vertical, and alphanumeric Mirror & Water reflections.
