# R23 — ✂️ Paper Cutting, Folding & Punching | காகித மடிப்பு வெட்டுதல் மற்றும் துளையிடுதல்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

Unfolding reconstructs where a punch or cut appears on the original sheet. Work backwards through the folds, reflecting the affected marks across each crease. A generic “double every time” shortcut fails on creases, overlapping images and folds that cover only part of the sheet.

**தமிழில்:** கடைசியாக மடித்ததை முதலில் விரி. ஒவ்வொரு மடிப்புக் கோட்டிற்கும் எதிர்ப்புறம் சமத் தொலைவில் துளையைப் பிரதிபலி. மடிப்புக் கோட்டிலேயே இருக்கும் புள்ளியை இருமுறை எண்ணாதே.

**Conventions:** Original sheet is the square 0≤x≤8,0≤y≤8; x grows right, y grows upward. A right-half-to-left-half fold uses crease x=4, leaving 0≤x≤4. A top-half-down fold uses y=4, leaving 0≤y≤4. Punches pass through **all layers present at that location**, unless stated otherwise. Point coordinates describe hole centres; sizes are assumed small enough not to merge except where explicitly discussed.

```text
Original8×8 square       After both centre folds
        y8                       y4
+-------+-------+          +-------+
|       |       |          |folded |
+-------+-------+ y4       |quarter|
|       |       |          +-------+ y0
+-------+-------+ y0       x0      x4
x0      x4      x8
```

**Terms:** crease = மடிப்புக் கோடு; layer = அடுக்கு; notch = ஓர வெட்டு; unfold = விரி; overlap = ஒரே இடத்தில் பொருந்துதல்.

### 1.1 Master Architecture Flowchart — LIFO Reverse-Unfold Reflection Engine

```text
+--------------------------------------------------------------------------+
| STEP 1: TRACK FOLD ORDER (LAST FOLDED = FIRST UNFOLDED -> LIFO)          |
|   |- Trace arrows: Fold 1 (Half) -> Fold 2 (Quarter) -> Punches / Cuts   |
|   |- Unfold ONLY across the LAST crease first!                           |
+--------------------------------------------------------------------------+
| STEP 2: APPLY EXACT MIRROR / WATER REFLECTION ACROSS EACH CREASE         |
|   |- Vertical Crease   -> Mirror Reflection (Left <-> Right)             |
|   |- Horizontal Crease -> Water Reflection  (Top <-> Bottom)             |
|   |- Diagonal Crease   -> Reflect coordinates across 45-deg line (x <->  |
+--------------------------------------------------------------------------+
| STEP 3: EDGE / CENTER CUTS & COUNT MULTIPLICATION CHECK                  |
|   |- Punched completely inside 1 quadrant (2 folds) -> x4 isolated shape |
|   |- Cut touching ONE fold edge -> Unfolds into DOUBLE merged shape      |
|   |- Cut touching CORNER vertex -> Unfolds into ONE central hole/diamond |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** reconstruct the folded region and layer count → locate the punch/cut relative to creases and free edges → undo the last fold → mirror the entire cut shape, not only its centre → continue in reverse order → merge coincident images → verify every hole lies on the sheet.

Required knowledge: [R22 reflections](21-R22-Mirror-and-Water-Images.md), left/right and symmetry. No GA facts are needed. Use coordinates for verification, then practise recognising the corresponding visible arrangement. “All layers” is crucial; a cut through only one exposed layer needs that layer’s identity.

## 3. 📄 One fold and point punches

For crease x=a, reflect(x,y) to(2a−x,y). For y=b, reflect to(x,2b−y). Keep the original hole and its reflected counterpart. If the point lies on the crease, those two coordinates coincide.

For a real finite circular punch centred on a crease, the folded paper carries a semicircular notch; opening restores one circular opening at that centre. Do not count two separate circles occupying the same place.

**தமிழில்:** துளை crease-இலிருந்து தள்ளி இருந்தால் பொதுவாக இரு இடங்கள். crease-மேல் இருந்தால் இரு image-களும் ஒரே இடம்.

### 🪜 Five worked models

#### Model 1

**Question:** Fold right half left across x=4. Punch at(2,3). Centres after opening?

1. Reflect across x=4: x′=8−2=6.
2. Keep y=3 and both layer locations.
3. **Answer: (2,3) and(6,3)**

**Check / trap:** Both are 2 units from the crease.

#### Model 2

**Question:** Same fold, punch centred at(4,3) on the crease. Distinct centres?

1. Reflection sends 4 to 8−4=4.
2. The image coincides with the original.
3. **Answer: One centre:(4,3)**

**Check / trap:** Two layers do not imply two distinct positions on the crease.

#### Model 3

**Question:** Same fold, punches at(1,1) and(3,1), both through all layers. Centres?

1. Reflect 1→7 and 3→5.
2. The four x-coordinates 1,3,5,7 are distinct.
3. **Answer: (1,1),(3,1),(5,1),(7,1)**

**Check / trap:** Count distinct images, not merely fold operations.

#### Model 4

**Question:** Fold top half down across y=4. Punch at(3,1). Centres after opening?

1. Reflect y:8−1=7; x stays 3.
2. Keep original and mirrored positions.
3. **Answer: (3,1) and(3,7)**

**Check / trap:** Do not reverse x for a horizontal crease.

#### Model 5

**Question:** Right-half-to-left fold is made, but a cut pierces only one unspecified layer. Can you guarantee symmetric holes in both halves?

1. The usual pair rule assumes every layer is cut.
2. Here one layer is cut and its identity is not supplied.
3. **Answer: No; additional layer information is needed**

**Check / trap:** Do not apply a full-depth punch rule to a shallow cut.

## 4. 🔁 Multiple folds and duplicate images

For the two centre folds, final quarter is 0≤x,y≤4. Unfold y=4 first, then x=4. A generic interior punch(x,y) yields(x,y),(x,8−y),(8−x,y),(8−x,8−y). Use a **set** of coordinates so duplicates are counted once.

These perpendicular centre reflections commute mathematically, but reverse-order unfolding remains the safe general method. Unequal, partial or diagonal folds cannot be replaced by a blind four-hole rule.

**தமிழில்:** இரண்டு மடிப்புகளுக்குப் பிறகு எப்போதும் நான்கு தனித் துளைகள் என்றில்லை. ஒரு crease-இல் இருந்தால் இரண்டு; இரு creases சந்திப்பில் இருந்தால் ஒரு centre மட்டுமே.

### 🪜 Five worked models

#### Model 6

**Question:** After x=4 then y=4 folds, punch at(1,2). Centres after full opening?

1. Undo y: (1,2),(1,6).
2. Undo x for both: add(7,2),(7,6).
3. **Answer: Four centres:(1,2),(1,6),(7,2),(7,6)**

**Check / trap:** These make a symmetric rectangular arrangement.

#### Model 7

**Question:** Same folds, punch at(4,2). How many distinct centres?

1. x-reflection fixes x=4.
2. y-reflection gives y=2 and 6.
3. **Answer: 2:(4,2),(4,6)**

**Check / trap:** Do not duplicate crease-fixed positions.

#### Model 8

**Question:** Same folds, punch at(4,4). How many distinct centres?

1. Both reflections fix the crease intersection.
2. Every generated image has the same coordinate.
3. **Answer: 1:(4,4)**

**Check / trap:** A quarter-circle edge cut opens into one full central opening when sized appropriately.

#### Model 9

**Question:** Same folds, small punches at(1,1) and(3,1). How many distinct centres?

1. First orbit uses x 1,7 and y 1,7; second uses x 3,5 and y 1,7.
2. The two sets do not overlap.
3. **Answer: 8 centres**

**Check / trap:** The small-hole assumption prevents nearby holes from merging.

#### Model 10

**Question:** Same folds, punch at(2,3). Which opening must occur in the original upper-right quarter?

1. Upper-right image has x=8−2=6 and y=8−3=5.
2. Both coordinates exceed 4.
3. **Answer: (6,5)**

**Check / trap:** (2,5) is upper-left, not upper-right.

## 5. ✂️ Cut shapes, edge notches and partial information

A cut on a folded edge reflects into a larger opening when the crease is unfolded. Reflect every vertex/arc of the cut. A free-edge cut may remain an outside notch rather than an enclosed interior hole. Do not select an answer solely by the number of black spots; shape and edge contact matter too.

**தமிழில்:** மடிப்பில் செய்த அரைவட்ட வெட்டு விரித்தால் முழுவட்டமாகலாம். வெளிப்புற ஓரத்தில் வெட்டியது உள்ளே தனித் துளை ஆகிவிடாது. வெட்டின் எல்லையையும் பிரதிபலி.

### 🪜 Five worked models

#### Model 11

**Question:** One x=4 fold. A small semicircular notch is cut along the crease, centred at(4,3), away from outer edges. Shape after opening?

1. Reflect the semicircle to the other side of the crease.
2. The two halves meet along their diameter.
3. **Answer: One circular opening**

**Check / trap:** Two detached circles would leave the cut halves disconnected incorrectly.

#### Model 12

**Question:** One x=4 fold. A triangular notch has vertices(4,1),(3,2),(4,3). What are the boundary vertices after opening?

1. Reflect the off-crease vertex(3,2) to(5,2); crease vertices stay fixed.
2. Combine the two triangles along the crease.
3. **Answer: Diamond with vertices(4,1),(3,2),(4,3),(5,2)**

**Check / trap:** The two triangular halves form one opening, not two separated triangles.

#### Model 13

**Question:** One x=4 fold. A small corner notch is cut at folded corner(0,8). Where are the corresponding original-sheet corner notches?

1. Reflect(0,8) across x=4 to(8,8).
2. Both points lie on the original top boundary corners.
3. **Answer: At top-left and top-right corners**

**Check / trap:** These are outside edge notches, not interior holes.

#### Model 14

**Question:** After folding, a shown circular cut touches the original outer boundary. Must the opened result be an isolated interior circle?

1. Boundary contact is preserved on the relevant original layer.
2. The removed region can connect to the exterior.
3. **Answer: No; it may be an edge notch**

**Check / trap:** Inspect boundary contact, not just the circular arc.

#### Model 15

**Question:** A drawing shows a punch but gives no fold direction or crease location. Can one unique unfolded pattern be justified?

1. Different creases reflect the same punch to different positions.
2. The missing fold information changes the result.
3. **Answer: No; the reconstruction is underdetermined**

**Check / trap:** Do not invent a fold because it matches one answer option.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. One x=4 fold, punch(1,2): partner?

2. One y=4 fold, punch(2,1): partner?

3. One x=4 fold, punch(4,1): distinct centres?

4. Two centre folds, punch(2,2): number of distinct centres?

5. Two centre folds, punch(2,4): centres?

6. Two centre folds, punch(4,4): number?

7. Which fold should be undone first?

8. Can an edge cut become an outside notch rather than an interior hole?

9. Do we reflect only a cut’s centre when comparing its shape?

10. Does a partial-depth cut guarantee the all-layer symmetry pattern?

### Answers and reasons

1. (7,2).

2. (2,7).

3. 1.

4. 4.

5. (2,4),(6,4).

6. 1.

7. The last fold made.

8. Yes.

9. No; reflect its whole boundary.

10. No.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Reflection across x=4 sends x=3 to what?

2. Reflection across y=4 sends y=2 to what?

3. Should coincident centres be counted twice?

4. Must fold arrows and crease positions be read before solving?

5. Do two folds always produce exactly four separate holes?

### Answers and reasons

1. 5.

2. 6.

3. No.

4. Yes.

5. No; crease locations, layers and overlap matter.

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

**Scope:** One/two centre folds, small full-depth punches, crease coincidences, cut-shape reconstruction and boundary cases. Complex multi-layer partial folds require tracing the actual layer footprint rather than extending the powers-of-two shortcut.

**Next in the notes sequence:** R24 — Completion of Figural Patterns.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Paper Cutting & Folding Quality Checklist

Eliminate wrong unfolded patterns instantly with these 10 crease-reflection rules:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Reverse-Order Unfolding (LIFO)** | Always unfold across the **most recent** fold crease first, then reflect the combined half across the earlier crease. | [ ] |
| **2** | **Hole Count Multiplication** | With $k$ complete non-overlapping half-folds, an interior punch multiplies to $2^k$ identical reflected cutouts. | [ ] |
| **3** | **Crease-Line Mirror Proximity** | Any punch near a crease reflects at the **same close distance** on the opposite side of that crease. | [ ] |
| **4** | **Merged-Edge Cutouts** | A semicircle or half-notch cut right ON a fold edge unfolds into a full circle/diamond **straddling** that crease. | [ ] |
| **5** | **Center-Corner Notch Rule** | A cut at the folded corner where 4 layers meet opens into a single large center hole (square -> diamond if diagonal corner). | [ ] |
| **6** | **Triangle / Asymmetric Cut Orientation** | Track where the **pointy tip** of a triangle/tear-drop cut points (toward crease -> faces mirrored tip after unfold). | [ ] |
| **7** | **Diagonal Fold 45-Deg Swap** | Across a `/` or `\` diagonal fold, top/bottom edges swap onto left/right edges! | [ ] |
| **8** | **No-Cut Quadrant Preservation** | Look at the final quadrant drawn before unfolding—the unfolded option MUST contain that exact pattern unchanged in its corner. | [ ] |
| **9** | **Transparent Sheet Folding Rule** | For "fold a transparent dotted sheet" questions, keep the stationary half fixed and reflect the dotted-arrow half onto it. | [ ] |
| **10** | **Overlap Layering Check** | In transparent sheet folding, lines landing on top of existing lines merge without disappearing unless erased. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Paper Folding to Pattern Completion

- **From [Chapter 22 (R23): Paper Cutting & Folding](22-R23-Paper-Cutting-Folding-and-Punching.md) -> [Chapter 23 (R24): Completion of Figural Patterns](23-R24-Completion-of-Figural-Patterns.md):** Symmetry across vertical, horizontal, and diagonal axes leads directly into reconstructing a missing quadrant of a symmetrical or cyclically rotating 2x2 / 3x3 design.
