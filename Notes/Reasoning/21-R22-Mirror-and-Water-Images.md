# R22 — 🪞 Mirror & Water Images | கண்ணாடி மற்றும் நீர்ப்பிம்பங்கள்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

In these two-dimensional puzzles, a **vertical mirror line** reverses left/right position while keeping height. A **horizontal water line** reverses top/bottom while keeping horizontal position. Always locate the shown reflection axis; a diagonal mirror requires a different transformation.

**தமிழில்:** செங்குத்துக் கண்ணாடியில் இடது–வலது மாறும்; மேலே–கீழே மாறாது. கிடைமட்ட நீர்ப்பிம்பத்தில் மேலே–கீழே மாறும்; இடது–வலது மாறாது.

Use a fixed 3×3 grid, numbered by rows 1–9. X means a mark; . means empty:

```text
Original     Vertical mirror    Water reflection
X X .        . X X              . . .
X . .        . . X              X . .
. . .        . . .              X X .
{1,2,4}      {2,3,6}            {4,7,8}
```

**Vocabulary:** axis = பிரதிபலிப்பு அச்சு; reflection = பிரதிபலிப்பு; distance from axis = அச்சிலிருந்து தொலைவு; symmetric = பிரதிபலித்தாலும் மாறாத; orientation = நோக்கும் திசை.

### 1.1 Master Architecture Flowchart — Mirror (L<->R) vs. Water (T<->B) Axis Engine

```text
+--------------------------------------------------------------------------+
| STEP 1: IDENTIFY THE REFLECTING AXIS LINE CAREFULLY!                     |
|   |- Vertical Line (MN / Left-Right) -> MIRROR IMAGE: Left <-> Right swa |
|   |    (Top & Bottom stay FIXED; string reverses order A-B-C -> C'-B'-A' |
|   |- Horizontal Line (PQ / Top-Bottom)-> WATER IMAGE : Top <-> Bottom sw |
|        (Left & Right stay FIXED; string keeps order A-B-C -> A'-B'-C')   |
+--------------------------------------------------------------------------+
| STEP 2: USE ANCHOR ELEMENT & SYMMETRIC-GLYPH ELIMINATION                 |
|   |- First check letter closest to mirror line (flips first & stays clos |
|   |- Mirror-Invariant Caps (11): A, H, I, M, O, T, U, V, W, X, Y         |
|   |- Water-Invariant  Caps (9) : B, C, D, E, H, I, K, O, X               |
+--------------------------------------------------------------------------+
| STEP 3: WATCH FONT-TRAP LETTERS & HORIZONTAL-MIRROR LINES                |
|   |- Beware diagonal/asymmetric letters: S, Z, N, J, G, 2, 3, 4, 5, 7, 9 |
|   |- A mirror placed ABOVE or BELOW a figure behaves as a WATER IMAGE!   |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** identify the axis → choose an asymmetric corner/mark → move it the same distance to the opposite side → transform every remaining feature → preserve size, count and fill → distinguish reflection from rotation. A single symmetric letter may not distinguish transformations.

No GK is needed. Letter and numeral symmetry depends on the **actual drawn glyph/font**. Do not memorise a claim that every handwritten A, B or digit looks identical in a mirror. In a reflected word, both the order of letters and each letter’s shape must be transformed; typing the reversed word alone is incomplete.

## 3. ↔️ Vertical-mirror reflection

For an n-column grid, vertical reflection maps(row,column)→(row,n+1−column). In 3×3:1↔3,4↔6,7↔9;2,5,8 stay fixed. Coordinates reflected across x=a obey x′=2a−x, y′=y.

The leftmost point becomes rightmost. An up arrow stays up under this vertical-axis reflection, while a right arrow becomes left. Shape outline and fill do not change independently.

**தமிழில்:** அச்சிலிருந்து எவ்வளவு தூரம் இடப்புறம் இருக்கிறதோ அதே தூரம் வலப்புறம் வை. வரிசை எண் மாறாது; column மட்டும் மாறும்.

### 🪜 Five worked models

#### Model 1

**Question:** Vertically mirror a mark at cell 1.

1. Cell 1 is row 1,col 1.
2. Reflect column 1→3 while keeping row 1.
3. **Answer: Cell 3**

**Check / trap:** A water image would send it to 7.

#### Model 2

**Question:** Vertically mirror marks{1,2,4}.

1. Map 1→3,2→2,4→6.
2. Keep all three transformed marks.
3. **Answer: {2,3,6}**

**Check / trap:** Centre-column mark 2 remains fixed.

#### Model 3

**Question:** A right-pointing arrow is reflected in a vertical mirror. Direction?

1. Its horizontal component reverses.
2. Right becomes left, with no vertical change.
3. **Answer: Left**

**Check / trap:** A half-turn would also flip an asymmetric up/down feature; compare the whole figure.

#### Model 4

**Question:** Point(2,5) is reflected across the line x=4. Find its image.

1. The point is 2 units left of the axis.
2. Place it 2 units right: x′=8−2=6; y′=5.
3. **Answer: (6,5)**

**Check / trap:** Equal distances from the axis verify reflection.

#### Model 5

**Question:** A filled centre mark 5 is vertically mirrored. Does its fill or position change?

1. Cell 5 lies on the reflection axis.
2. Reflection preserves its fill as well.
3. **Answer: Filled mark remains at 5**

**Check / trap:** Do not invert colours unless separately instructed.

## 4. ↕️ Horizontal water reflection

For an n-row grid, horizontal reflection maps(row,column)→(n+1−row,column). In 3×3:1↔7,2↔8,3↔9;4,5,6 stay fixed. Across y=b, coordinates obey x′=x, y′=2b−y.

For a word written on one line, a horizontal reflection does not reverse the left-to-right order of its letter positions; it flips each actual glyph vertically. Reflection is a geometric instruction, not a command to reverse a string.

**தமிழில்:** நீர்ப்பிம்பத்தில் இடது/வலது வரிசையை அப்படியே வை; உயரத்தை மட்டும் அச்சின் மறுபுறம் மாற்று.

### 🪜 Five worked models

#### Model 6

**Question:** Water-reflect a mark at cell 2.

1. Cell 2 is top-middle.
2. Its same-column counterpart is bottom-middle.
3. **Answer: Cell 8**

**Check / trap:** Do not move it to a corner.

#### Model 7

**Question:** Water-reflect marks{1,2,4}.

1. Map 1→7,2→8,4→4.
2. Collect the three images.
3. **Answer: {4,7,8}**

**Check / trap:** Middle-row cell 4 stays fixed.

#### Model 8

**Question:** Water-reflect an upward arrow.

1. Its vertical direction reverses.
2. Up becomes down.
3. **Answer: Down**

**Check / trap:** A horizontal right arrow would remain right.

#### Model 9

**Question:** Reflect point(3,1) across y=4.

1. The point lies 3 units below the axis.
2. Image y′=8−1=7; x stays 3.
3. **Answer: (3,7)**

**Check / trap:** Horizontal distance from the y-axis is unchanged.

#### Model 10

**Question:** Three labelled object positions lie left-to-right P,Q,R. After a horizontal-axis reflection, what is the left-to-right position order?

1. Only their heights change.
2. The x-coordinates keep their order.
3. **Answer: P,Q,R**

**Check / trap:** Each object’s actual glyph/shape still flips vertically; unchanged order does not mean unchanged appearance.

## 5. 🔄 Reflection versus rotation and symmetry

A180° rotation reverses both row and column. A single vertical reflection reverses only column; a single horizontal reflection only row. Applying vertical and horizontal reflections about perpendicular centre axes in succession produces a 180° rotation.

Reflecting twice about the **same** axis restores the original. A figure symmetric about that axis can look unchanged after one reflection; this does not mean reflection has no effect on every figure.

**தமிழில்:** ஒரே அச்சில் இருமுறை பிரதிபலித்தால் முதல் உருவம் திரும்பும். இரண்டு வெவ்வேறு செங்குத்தான மைய அச்சுகளில் பிரதிபலித்தால் அரைச் சுழற்சி கிடைக்கும்.

### 🪜 Five worked models

#### Model 11

**Question:** For mark 1, compare vertical mirror, water image and 180° rotation.

1. Vertical changes column:1→3; water changes row:1→7.
2. Half-turn changes both:1→9.
3. **Answer: 3,7,9 respectively**

**Check / trap:** These three transformations are not interchangeable.

#### Model 12

**Question:** Reflect{1,4,8} twice about the vertical centre line.

1. First image={3,6,8}.
2. Reflect again:3→1,6→4,8 fixed.
3. **Answer: {1,4,8}**

**Check / trap:** Two reflections about the same axis undo each other.

#### Model 13

**Question:** Apply vertical then horizontal centre reflection to{1,2}.

1. Vertical gives{2,3}.
2. Horizontal sends 2→8,3→9.
3. **Answer: {8,9}**

**Check / trap:** This matches a 180° rotation of the original.

#### Model 14

**Question:** Is pattern{1,3,5} symmetric about the vertical centre line?

1. 1 and 3 exchange places;5 stays fixed.
2. The occupied set after reflection is unchanged.
3. **Answer: Yes**

**Check / trap:** Individual marks moved, but the whole pattern matches.

#### Model 15

**Question:** Can reflecting a word be checked by reversing its typed letter order alone?

1. A mirror also transforms each letter’s drawn shape.
2. A reversed string omits the glyph reflection.
3. **Answer: No**

**Check / trap:** Use the visible letter forms, especially asymmetric ones.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Vertical image of 9?

2. Water image of 9?

3. Half-turn image of 9?

4. Vertical image of{2,5,8}?

5. Water image of{4,5,6}?

6. Vertical image of a downward arrow?

7. Water image of a left arrow?

8. Reflect(1,2) across x=3.

9. Reflect(1,2) across y=3.

10. Does reflection preserve the number of marks?

### Answers and reasons

1. 7.

2. 3.

3. 1.

4. Unchanged; all lie on the vertical axis.

5. Unchanged; all lie on the horizontal axis.

6. Down; its horizontal component is zero.

7. Left; horizontal direction is preserved.

8. (5,2).

9. (1,4).

10. Yes, with coincident positions treated as the same physical location; a rigid reflection is one-to-one.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Vertical mirror changes rows or columns in our grid?

2. Water reflection changes rows or columns?

3. Does a single reflection generally equal 180° rotation?

4. Two reflections about the same axis do what?

5. Can letter symmetry depend on font?

### Answers and reasons

1. Columns.

2. Rows.

3. No.

4. Restore the original.

5. Yes; inspect the actual glyph.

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

**Boundary:** These are plane-figure transformations about explicitly identified axes. Real three-dimensional optical mirror descriptions and diagonal-axis questions need their own geometry. Do not apply a centre-grid shortcut to an axis drawn elsewhere.

**Next in the notes sequence:** R23 — Paper Cutting, Folding & Punching.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Mirror & Water Images Quality Checklist

Solve reflection problems cleanly in under 10 seconds with these 10 verification rules:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Axis Orientation Check** | Look at the line `MN` on the diagram first—a horizontal line at the bottom/top means Water reflection even if the text says mirror! | [ ] |
| **2** | **Near-the-Mirror Rule** | Any dot, corner, or last character closest to a vertical mirror MUST remain closest to the mirror in the reflection. | [ ] |
| **3** | **String Order Swap vs. Preserved** | Vertical mirror reverses word order (`CAT -> TAC` mirrored); water image preserves left-to-right order (`CAT` stays `C-A-T` upside down). | [ ] |
| **4** | **Vertical Flip Prohibition (Mirror)** | In a vertical Mirror Image, an object at the TOP can NEVER move to the bottom—reject options that flip vertically. | [ ] |
| **5** | **Horizontal Flip Prohibition (Water)** | In a Water Image, a mark on the LEFT stays on the LEFT—reject options that swap left to right. | [ ] |
| **6** | **11 Mirror-Symmetric Capitals** | Use `A, H, I, M, O, T, U, V, W, X, Y` (same under vertical mirror) to spot fake changes immediately. | [ ] |
| **7** | **9 Water-Symmetric Capitals** | Use `B, C, D, E, H, I, K, O, X` (same under horizontal water flip, assuming symmetric font) for instant cuts. | [ ] |
| **8** | **Clock Time Mirror Shortcut** | Vertical mirror clock: `11:60 - Time`; Horizontal water clock: subtract from `18:30` (or `17:90` if minutes > 30). | [ ] |
| **9** | **Diagonal Line Slope Flip** | A forward slash `/` flips to a backslash `\` under BOTH vertical mirror and horizontal water reflections. | [ ] |
| **10** | **Asymmetric Digit Check** | Verify `2, 3, 4, 5, 6, 7, 9` and lowercase `b/d`, `p/q`, `n/u` stroke openings explicitly before picking. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Mirror & Water Images to Paper Cutting & Folding

- **From [Chapter 21 (R22): Mirror & Water Images](21-R22-Mirror-and-Water-Images.md) -> [Chapter 22 (R23): Paper Cutting, Folding & Punching](22-R23-Paper-Cutting-Folding-and-Punching.md):** Unfolding a cut sheet of paper step-by-step is literally **chaining Mirror and Water reflections backwards** across each crease line in reverse folding order!
