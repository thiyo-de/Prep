# R20 — 🔄 Non-verbal Analogy | உருவ ஒப்புமை

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

In A:B :: C:?, find the transformation that maps the **whole** first figure to the second, then apply the same transformation to C. Do not merely select the option most similar to C.

**தமிழில்:** முதல் இணையில் நடந்த மாற்றத்தை கண்டுபிடித்து இரண்டாவது உருவத்திற்கும் அதே முறையில் செய். அருகிலுள்ள தோற்றம் மட்டும் போதாது.

Use a 3×3 grid numbered by rows. A set such as{1,2} marks those cells. Dots mean blank cells:

```text
1 2 3       X X .      . . X
4 5 6       . . .  →   . . X
7 8 9       . . .      . . .
             {1,2}      {3,6}
```

The illustrated transformation is 90° clockwise. Shape, number, fill and inside/outside relationships can also change; record them separately.

### 1.1 Master Architecture Flowchart — A : B :: C : ? Visual Rule Transfer

```text
+--------------------------------------------------------------------------+
| STEP 1: EXTRACT THE EXACT OPERATOR TRANSFORMING A -> B                   |
|   |- Check 1 ROTATE/REFLECT : 90/180 deg turn, Horizontal/Vertical Mirro |
|   |- Check 2 LAYER SWAP     : Outer shape becomes Inner (big <-> small)  |
|   |- Check 3 SIDE CHANGE    : Sides +1 / -1 (or divided into N equal par |
|   |- Check 4 SHADE & COUNT  : Solid <-> Hollow inversion, symbol split/m |
+--------------------------------------------------------------------------+
| STEP 2: LOCK THE OPERATOR & APPLY IDENTICALLY TO C -> D                  |
|   |- Transfer EVERY sub-rule (rotation + shading + side shift), not just |
+--------------------------------------------------------------------------+
| STEP 3: VERIFY EDGE CASES BEFORE SELECTING OPTION                        |
|   |- Guard Mirror vs. 180-deg Rotation on asymmetric flags/letters       |
|   |- Verify orientation of inner lines stays consistent with new outer f |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** describe A’s features → explain every change in B → name what remains unchanged → apply that same rule to C → eliminate any option failing even one feature. Prefer an explicitly stated transformation or a rule supported by all distinguishing marks, not an elaborate rule invented just to fit an option.

Supporting knowledge: quarter-turns, reflections, counts and spatial words. No GA facts are needed. Rotation preserves handedness; reflection reverses it. A symmetric source can make two transformations observationally indistinguishable; the question needs more evidence or discriminating options.

## 3. ↪️ Rigid rotations and reflections

For grid rows/columns 1…3: clockwise(r,c)→(c,4−r); half-turn→(4−r,4−c); vertical-mirror→(r,4−c); water/top-bottom mirror→(4−r,c). Move **every marked cell**, then preserve any fill/shape unless the example pair says otherwise.

**தமிழில்:** rotation-இல் முழு உருவத்தையும் ஒரே கோணத்தில் திருப்பு. reflection-இல் குறிப்பிட்ட axis-க்கு எதிர்புறம் சமத் தொலைவில் மாற்று.

### 🪜 Five worked models

#### Model 1

**Question:** Allowed transformations are the four rotations. A={1,2}, B={3,6}. For C={4,5}, find D.

1. The asymmetric A maps to B by 90° clockwise.
2. 4→2 and 5→5 under that rotation.
3. **Answer: {2,5}**

**Check / trap:** Check both cells of A; a single corner could fit other transformations.

#### Model 2

**Question:** Given transformation is 180°. C={1,6,8}. Find its partner.

1. A half-turn maps 1→9,6→4,8→2.
2. Collect the transformed occupied cells.
3. **Answer: {2,4,9}**

**Check / trap:** Order in a set is not an extra orientation feature.

#### Model 3

**Question:** Given transformation is a vertical mirror. C={1,5,8}. Find its partner.

1. Left/right swap:1→3; middle column stays fixed.
2. 5 and 8 remain where they are.
3. **Answer: {3,5,8}**

**Check / trap:** A water reflection would move different cells.

#### Model 4

**Question:** Given transformation is a horizontal water reflection. C={2,4,9}. Find its partner.

1. Top/bottom swap:2→8,4→4,9→3.
2. Collect 3,4,8.
3. **Answer: {3,4,8}**

**Check / trap:** Left/right coordinates are unchanged.

#### Model 5

**Question:** The first pair is a centre dot→the same centre dot. Does it uniquely tell how an asymmetric second figure must transform?

1. Identity, rotations and reflections all preserve the centre dot.
2. The first pair alone does not distinguish them.
3. **Answer: No; transformation is underdetermined**

**Check / trap:** Do not claim a uniquely justified rotation from a fully symmetric example.

## 4. ➕ Addition, removal and fill changes

Describe changes in objects, not vague impressions: “remove the central dot”, “add one line at the right”, or “toggle every occupied cell’s fill”. Background whitespace is not automatically a shape. Count objects before and after; a rotation should not change the number of objects.

When a rule refers to location, apply it to that location in C, not to an object with a similar name elsewhere. If the required object is absent, do not invent a silent deletion rule.

**தமிழில்:** எதைச் சேர்த்தது, எதை நீக்கியது, எதை நிரப்பியது என்று துல்லியமாக எழுது.

### 🪜 Five worked models

#### Model 6

**Question:** Rule: add one outlined circle without changing existing shapes. C has 2 outlined circles. Result?

1. The same addition applies once.
2. 2+1=3.
3. **Answer: 3 outlined circles**

**Check / trap:** Do not double all objects; the rule says add one.

#### Model 7

**Question:** Rule: remove the mark at centre 5. C={1,5,9}. Result?

1. Delete exactly the centre cell.
2. Keep both corner marks.
3. **Answer: {1,9}**

**Check / trap:** Removing a corner instead fails the location rule.

#### Model 8

**Question:** Rule: toggle fill of every shape, preserving position. C has an outline triangle left and filled circle right. Result?

1. Outline becomes filled; filled becomes outline.
2. Keep the triangle left and circle right.
3. **Answer: Filled triangle left; outline circle right**

**Check / trap:** Swapping locations would be an extra transformation.

#### Model 9

**Question:** Rule: add centre 5 if absent; otherwise leave marks unchanged. C={2,5,8}. Result?

1. The conditional instruction tests whether 5 is already occupied.
2. It is occupied, so add nothing.
3. **Answer: {2,5,8}**

**Check / trap:** Do not count two marks in one cell unless explicitly permitted.

#### Model 10

**Question:** Rule: remove exactly one dot. C contains no dots, only a square. Is a result defined by that rule alone?

1. The required removable object does not exist.
2. No instruction says what to do in this case.
3. **Answer: Not determined under the given rule**

**Check / trap:** Do not remove the square to force an answer.

## 5. 🧩 Combined transformations and operation order

Write a combined rule as numbered operations. Rotation then a location-based deletion can differ from deletion then rotation. Transforming every object and then toggling its fill is easier to check by recording both final position and fill.

Inside/outside or big/small roles can be swapped as a separate operation. Preserve all properties that are not changed by the demonstrated rule.

**தமிழில்:** இரண்டு செயல்களின் வரிசையும் விதியின் ஒரு பகுதி. “முதலில் திருப்பு, பிறகு நீக்கு” என்பதை மாற்றாதே.

### 🪜 Five worked models

#### Model 11

**Question:** Rule: rotate 90° clockwise, then toggle fill. C has an outlined mark at 1. Result?

1. Rotate position 1→3.
2. Toggle outline to filled.
3. **Answer: Filled mark at 3**

**Check / trap:** Both position and fill must match.

#### Model 12

**Question:** Rule: swap inner and outer shapes, preserving each shape’s fill. C is an outlined square enclosing a filled triangle. Result?

1. The triangle takes the outer role; square the inner role.
2. Their original fills stay attached to the shapes.
3. **Answer: Filled outer triangle enclosing outlined square**

**Check / trap:** Do not toggle fill unless the rule says so.

#### Model 13

**Question:** Rule: rotate 90° clockwise, then delete any mark at cell 3. C={1,2}. Result?

1. Rotate to{3,6}.
2. Delete 3, leaving 6.
3. **Answer: {6}**

**Check / trap:** Deleting 3 before rotating would remove nothing and give a different result.

#### Model 14

**Question:** Rule: delete cell 3 first, then rotate 90° clockwise. C={1,2}. Result?

1. There is no mark at 3, so the conditional deletion does nothing.
2. Rotate 1→3,2→6.
3. **Answer: {3,6}**

**Check / trap:** This deliberately reverses the previous model’s operation order.

#### Model 15

**Question:** The demonstrated rule preserves object count. Candidate option adds an extra dot but has the correct orientation. Accept it?

1. Orientation is only one required feature.
2. Extra dot violates the count invariant.
3. **Answer: Reject**

**Check / trap:** An option must satisfy every demonstrated property.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Rotate cell 7 clockwise 90°.

2. Rotate{2,5} by 180°.

3. Vertically mirror{1,4,7}.

4. Water-reflect{1,2,3}.

5. Toggle fill of an outlined circle.

6. Delete centre from{2,5,6}.

7. Add centre if absent to{1,9}.

8. Rotate cell 2 clockwise then toggle an initially filled mark.

9. Can rotation alone change three objects into four?

10. Must the same A→B rule also be applied to C?

### Answers and reasons

1. Cell 1.

2. {5,8}.

3. {3,6,9}.

4. {7,8,9}.

5. Filled circle; shape unchanged.

6. {2,6}.

7. {1,5,9}.

8. Outlined mark at 6.

9. No.

10. Yes; do not choose an unrelated attractive rule.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Analogy format A:B::C:? asks for what?

2. Does a half-turn equal 180°?

3. Can a symmetric first figure conceal the transformation?

4. Can combining transformations require attention to order?

5. Correct orientation but wrong fill: fully correct option?

### Answers and reasons

1. The same transformation applied to C.

2. Yes.

3. Yes.

4. Yes.

5. No.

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

**Scope:** Rotations, reflections, addition/removal, fill, role changes and combined transformations. These exact grids teach method; complex illustrated PYQs need their own visible options and verified source.

**Next in the notes sequence:** R21 — Non-verbal Classification.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Non-Verbal Analogy Quality Checklist

Ensure faithful A->B transformation onto C->? with these 10 checks:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Complete Rule Extraction** | List ALL changes from A to B (shape, count, shading, rotation) before looking at C. | [ ] |
| **2** | **Mirror vs. Rotation Split** | Distinguish left-right mirror flips from 180-degree rotations using an off-center hook or notch. | [ ] |
| **3** | **Nested Layer Swap** | Check if the outer boundary moves inside and the inner figure expands to become the new outer shell. | [ ] |
| **4** | **Side Increment / Decrement** | Verify `sides(B) - sides(A)` (`+1`, `-1`, `*2`) and apply the exact delta to C's polygon. | [ ] |
| **5** | **Shading Inversion Check** | If solid black turns hollow white and dashed becomes solid in A->B, mirror that fill flip in C->?. | [ ] |
| **6** | **Line / Dot Multiplication** | Check if internal dots equal polygon vertices or sides (`triangle -> 3 dots`, `square -> 4 dots`). | [ ] |
| **7** | **Open vs. Closed Cut** | Note if lines are removed, doubled, curved, or crossed between A and B. | [ ] |
| **8** | **Relative Position Preservation** | When rotating the entire frame, ensure internal pointers rotate WITH the frame unless anchored. | [ ] |
| **9** | **Symmetry Trap Guard** | Watch out when C is symmetrical (circle/square) where A was asymmetrical—verify subtle interior marks. | [ ] |
| **10** | **Reverse Verification** | Check whether the reverse transform `D -> C` mirrors `B -> A` cleanly. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Non-Verbal Analogy to Classification

- **From [Chapter 19 (R20): Non-Verbal Analogy](19-R20-Non-Verbal-Analogy.md) -> [Chapter 20 (R21): Non-Verbal Classification](20-R21-Non-Verbal-Classification.md):** Now you flip from applying a single transformation pair (`A -> B`) to discovering the **shared invariant property** uniting four figures and isolating the one odd-figure exception.
