# R15 — 🎲 Cubes & Dice | கனசதுரம் மற்றும் பகடை

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

A cube has 6 faces, 12 edges and 8 vertices (corners). Each face touches four others along edges and has exactly one opposite face. A die is a cube with labels; those labels do not change the geometry.

**தமிழில்:** ஒரே face-க்கு நான்கு பக்க faces அடுத்ததாகவும் ஒரு face எதிராகவும் இருக்கும். எண்களின் கூட்டுத்தொகை 7 என்ற விதி எல்லா குறியிட்ட கனசதுரங்களுக்கும் பொருந்தாது.

**Terms:** adjacent = விளிம்பில் அடுத்துள்ள; opposite = நேரெதிர்; net = விரித்த தள வடிவம்; rotation = சுழற்சி; vertex = மூலை; painted face = நிறம் பூசப்பட்ட முகப்பு.

For models with numbers, faces have distinct labels unless stated. Assume opposite numbers sum to 7 **only when a standard die convention is explicitly given**. For custom letter/number cubes use geometry and the provided views.

### 1.1 Master Architecture Flowchart — Dice Rotation & Painted Cube Formulas

```text
+--------------------------------------------------------------------------+
| PART A: DICE OPPOSITE-FACE & OPEN-NET RULES                              |
|   |- Single Dice: Standard (Opp sum = 7) vs. General (Adj sum = 7 allowe |
|   |- Two Views (1 Common Face): Rotate CW from common face -> direct pai |
|   |- Two Views (2 Common Faces): Remaining two faces MUST be opposite!   |
|   |- Open Net  : Alternate faces along straight strip = Opposite; never  |
+--------------------------------------------------------------------------+
| PART B: PAINTED N x N x N CUBE CUT FORMULAS (n = Big Side / Small Side)  |
|   |- Total Small Cubes = n^3 | Total Cuts = 3 * (n - 1)                  |
|   |- 3 Faces Painted (Corners) = ALWAYS 8 (for n >= 2)                   |
|   |- 2 Faces Painted (Edges)   = 12 * (n - 2)                            |
|   |- 1 Face  Painted (Centers) =  6 * (n - 2)^2                          |
|   |- 0 Faces Painted (Core)    =      (n - 2)^3                          |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** identify whether the task concerns labels, orientation, a net or painted pieces → preserve the same cube across all views → list edge adjacencies/opposites → rotate physically or with a labelled sketch → check all faces. A reflection is not a physical rotation.

No GK list is required. Learn cube structure and powers. A normal corner view shows three mutually adjacent faces; none of those three is opposite another. Comparing two views requires matching their orientation, not merely counting common labels.

## 3. 👀 Dice views and opposite faces

If a face has been seen adjacent to four distinct faces, the remaining sixth label is its opposite. To compare views with the same top, rotate the side-face ring while keeping the top fixed.

For one example cube use top 1, bottom 6, front 2, back 5, right 3, left 4. Clockwise side order viewed from above depends on perspective, so record the concrete valid corner views instead: (top,front,right) can be (1,2,3), (1,3,5), (1,5,4), (1,4,2).

**தமிழில்:** ஒரே top-ஐ வைத்துக் கொண்டு பக்கங்களைச் சுழற்றும்போது சுற்று வரிசை காக்கப்பட வேண்டும். ஒரு முகத்தைக் கண்ணாடி போலத் திருப்புவது rotation அல்ல.

### 🪜 Five worked models

#### Model 1

**Question:** A corner view shows top A, front B, right C. Can A be opposite B?

1. Top and front meet along an edge in this view.
2. Opposite faces never share an edge.
3. **Answer: No**

**Check / trap:** Any two faces in the same three-face corner view are adjacent.

#### Model 2

**Question:** A standard die is explicitly defined with opposite faces summing to 7. Opposite of 2?

1. Use the supplied numbering convention.
2. 7−2=5.
3. **Answer: 5**

**Check / trap:** Without that convention the labels alone would not determine it.

#### Model 3

**Question:** Labels are 1–6. Face 1 is seen adjacent to 2,3,4,5. Its opposite?

1. Four distinct neighbours exhaust all adjacent faces.
2. Only label 6 remains.
3. **Answer: 6**

**Check / trap:** This works because labels are distinct and all four adjacencies are known.

#### Model 4

**Question:** Same cube has views (top,front,right)=(1,2,3) and (1,3,5). What is opposite 2?

1. With top fixed, rotate side 3 from right to front.
2. The old back moves to the new right, so back is 5.
3. **Answer: 5**

**Check / trap:** Track a quarter-turn; do not treat the two views as unrelated cubes.

#### Model 5

**Question:** A cube has six distinct labels. Can two views with exactly the same top A and front B have right C in one and right D in the other, C≠D?

1. Fixing two adjacent labelled faces fixes orientation.
2. The right face cannot change while both top and front remain fixed.
3. **Answer: No; the views are inconsistent**

**Check / trap:** Do not incorrectly call C and D opposites in this situation.

## 4. 📄 Nets, folding and rigid rotations

Use this net for all five models in this group. Each letter labels one equal square:

```text
    A
B   C   D   E
    F
```

Fold C as the front: A becomes top, F bottom, B left, D right, E back. Thus opposite pairs are A–F, B–D, C–E. Two net squares not sharing a drawn edge can still become adjacent after folding.

For an unfamiliar net, fix one square and fold its neighbours 90°. Track where each remaining square lands. If two squares land on the same face, it is not a valid non-overlapping cube net. Do not rely on “two squares apart” without accounting for the net’s layout.

**தமிழில்:** விரித்த படத்தில் தூரமாக இருப்பதால் எதிர் face என்று முடிவு செய்யாதே. மடித்தபிறகு எங்கு வரும் என்பதைப் பார்.

### 🪜 Five worked models

#### Model 6

**Question:** In the displayed net, which face is opposite A?

1. Fix C at front; fold A upward and F downward.
2. They become top and bottom.
3. **Answer: F**

**Check / trap:** They share neither an edge nor a corner on the folded cube.

#### Model 7

**Question:** Which face is opposite B?

1. B folds to left; D folds to right.
2. Left and right are opposites.
3. **Answer: D**

**Check / trap:** Their separation on the unfolded page is not the general rule; folding is.

#### Model 8

**Question:** Which face is opposite C?

1. C stays front; D becomes right.
2. E folds around from D to the back.
3. **Answer: E**

**Check / trap:** E is not a second right face.

#### Model 9

**Question:** Can A, B and E meet at one corner of this cube?

1. They are top, left and back.
2. These three orientations meet at the top-left-back vertex.
3. **Answer: Yes**

**Check / trap:** No opposite pair is included, and the concrete fold verifies the corner.

#### Model 10

**Question:** From topA/frontC/rightD, roll the cube so old top becomes front and old front becomes bottom. What is the new top?

1. This roll sends old back to top.
2. The net places E at the back.
3. **Answer: E**

**Check / trap:** Left/right remain B/D during this roll; old bottom does not move to top in one quarter-turn.

## 5. 🧊 Painted and cut cubes

A large cube is painted on all six outside faces and divided into n×n×n equal small cubes, with n≥2. Total=n³. Exactly three painted faces:8 corners. Exactly two:12(n−2) edge-interior pieces. Exactly one:6(n−2)² face-interior pieces. None:(n−2)³ inner pieces.

Why subtract 2? Along an edge remove its two corner positions; on a face remove the outer border in both directions. The four categories are disjoint and their sum must equal n³. For n=1, the one uncut cube has **six** painted faces, so the usual four-category formulas do not apply.

**தமிழில்:** மூலைக் கட்டிகளுக்கு3 முகங்கள்; விளிம்பின் நடுப்பகுதிக்கு2; முகப்பின் உள்ள்பகுதிக்கு1; உள்ளே இருப்பதற்கு0. ஆறு வெளிப்புற faces அனைத்தும் பூசப்பட்டிருக்க வேண்டும்.

### 🪜 Five worked models

#### Model 11

**Question:** A painted cube is cut into 3 pieces along every edge. Total small cubes?

1. There are 3 independent positions along each dimension.
2. 3×3×3=27.
3. **Answer: 27**

**Check / trap:** It is not 3×6; count volume positions.

#### Model 12

**Question:** For n=3, how many pieces have exactly 3 painted faces?

1. Only corner pieces touch three external faces.
2. A cube has 8 corners.
3. **Answer: 8**

**Check / trap:** This count is constant for n≥2.

#### Model 13

**Question:** For n=4, how many pieces have exactly 2 painted faces?

1. Each of 12 edges has 4−2=2 non-corner pieces.
2. 12×2=24.
3. **Answer: 24**

**Check / trap:** Corners have 3 painted faces and must be excluded.

#### Model 14

**Question:** For n=5, how many pieces have exactly 1 painted face?

1. Each face has(5−2)²=9 interior pieces.
2. Six faces give 6×9=54.
3. **Answer: 54**

**Check / trap:** Do not count border pieces again.

#### Model 15

**Question:** For n=4, how many pieces are unpainted? Verify the whole partition.

1. Inner cube has side 4−2=2, so unpainted=8.
2. Corners 8+edge 24+face 24+inner 8=64=4³.
3. **Answer: 8 unpainted**

**Check / trap:** A total check catches overlapping categories.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. How many faces does a cube have?

2. How many edge-adjacent faces does one face have?

3. Can two opposite faces appear together in a normal three-face corner view?

4. Does every labelled die have opposite labels summing to 7?

5. In the displayed net, opposite F?

6. In the displayed net, opposite D?

7. A six-face-painted cube cut n=2: how many three-painted pieces?

8. n=3: exactly two painted faces?

9. n=3: exactly one painted face?

10. n=3: no painted face?

### Answers and reasons

1. 6.

2. 4.

3. No.

4. No; only under a supplied/standard numbering convention.

5. A.

6. B.

7. 8; every piece is a corner.

8. 12;12(3−2).

9. 6;6(3−2)².

10. 1; the central piece.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Cube edges?

2. Cube vertices?

3. Total pieces when each edge is split into 4?

4. Does n=1 fit the exactly-three-painted-corners formula?

5. Should painted-piece categories sum to total pieces?

### Answers and reasons

1. 12.

2. 8.

3. 64.

4. No; the single uncut cube has 6 painted faces.

5. Yes; they partition the pieces.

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

**Limits:** Painted-piece formulas assume equal cuts and all six outside faces painted. Different painted faces, rectangular blocks, holes, removed cubes or dice with repeated labels need fresh counting. Face-centre letters here are labels; their printed orientation is not part of the task.

**Next in the notes sequence:** R17 — Figure Counting.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Cubes & Dice Quality Checklist

Verify 3D rotations, open-net folds, and painted sub-cube counts with these 10 checkpoints:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Opposite Faces Never Touch** | On ANY valid folded 3D die view, two opposite faces can NEVER be visible simultaneously—instant elimination! | [ ] |
| **2** | **1-Common-Face Clockwise Rule** | Align both dice views on the common face and list neighbors in identical **Clockwise** order to pair opposites. | [ ] |
| **3** | **2-Common-Faces Rule** | When two views share 2 identical faces, the remaining 3rd face on View 1 is opposite the 3rd face on View 2. | [ ] |
| **4** | **Standard vs. Non-Standard Dice** | Check adjacent pairs FIRST; only treat as Standard Die (1<->6, 2<->5, 3<->4) if no adjacent pair sums to 7 or prompt says Standard. | [ ] |
| **5** | **Open-Net Alternate Step** | In an unfolded cross/strip net, skipping one square in a straight line locates its opposite face; apply L/Z-shift if off-axis. | [ ] |
| **6** | **Correct Division Factor n** | Compute $n = \text{Side}_{\text{big}} / \text{Side}_{\text{small}}$ carefully before using $(n-2)$ formulas. | [ ] |
| **7** | **Sum Sanity Check on Sub-Cubes** | Confirm $8 + 12(n-2) + 6(n-2)^2 + (n-2)^3 = n^3$ every time when solving custom painted cubes. | [ ] |
| **8** | **"At Least" Phrase Alert** | "At least 2 faces painted" = (2-face) + (3-face corners); "At least 1" = Total - 0-face! | [ ] |
| **9** | **Multi-Color / Partial Paint Guard** | Do NOT blindly apply uniform $6(n-2)^2$ if only 4 sides or 3 different colors are painted—count corners/edges per face. | [ ] |
| **10** | **Clockwise Triangle/Symbol Fold** | In symbol-net questions, verify whether asymmetric arrows rotate CW or flip inward when folded. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Cubes & Dice to Figure Counting

- **From [Chapter 16 (R15): Cubes & Dice](16-R15-Cubes-and-Dice.md) -> [Chapter 17 (R17): Figure Counting](17-R17-Figure-Counting.md):** After mastering 3D sub-cube decomposition, Chapter 17 introduces **2D structural decomposition**—using layer formulas and base-partition counting so no hidden triangles, squares, or rectangles are missed or double-counted.
