# R24 — 🧩 Completion of Figural Patterns | விடுபட்ட உருவப் பகுதியை நிரப்புதல்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

A missing-piece question asks which tile or figure restores the surrounding pattern. The answer must fit the boundary, internal marks and the row/column rule, not merely resemble a neighbouring tile.

**தமிழில்:** விடுபட்ட பகுதி எல்லைகளில் கோடுகள் சரியாக இணைய வேண்டும். அருகிலுள்ள படத்தைப் போல இருப்பது மட்டும் போதாது; முழு விதிக்கும் பொருந்த வேண்டும்.

**Terms:** continuity = கோடு இடைவெளியின்றித் தொடர்தல்; boundary = எல்லை; endpoint = கோட்டின் முனை; motif = மீளும் சிறு வடிவம்; overlay = உருவங்களை மேலிடுதல்; symmetry axis = சமச்சீர் அச்சு.

For tile exercises, N/E/S/W mean the midpoint of the top/right/bottom/left edge. “Join N-S” is a vertical segment; “join N-E” is a corner turn. A connector map is a precise description of the drawn line, not a compass journey.

```text
    N
    |
W --?-- E     Missing tile must match the stubs that
    |        actually enter it, not every possible side.
    S
```

### 1.1 Master Architecture Flowchart — Missing-Quadrant Symmetry & Continuity Fix

```text
+--------------------------------------------------------------------------+
| STEP 1: DETECT OVERALL MATRIX LAW (SYMMETRY vs. ROTATION vs. GRID)       |
|   |- Type A RADIAL/BILATERAL SYMMETRY: Mirror adjacent quadrant L<->R /  |
|   |- Type B 90-DEG CYCLIC ROTATION   : Rotate adjacent quadrant +90 CW/C |
|   |- Type C 3x3 ROW/COLUMN MATRIX   : Check shape/count rule across row  |
+--------------------------------------------------------------------------+
| STEP 2: LOCK 3 BOUNDARY CONTINUITY CHECKPOINTS FIRST                     |
|   |- Check 1 OUTER CORNER : Which corner touches center intersection?    |
|   |- Check 2 EDGE ANCHORS : Exact coordinates where lines cross borders  |
|   |- Check 3 ARC / DIAGONAL: Does diagonal go Center <-> Outer Corner?   |
+--------------------------------------------------------------------------+
| STEP 3: VERIFY SHADING PARITY & REJECT NEAR-ROTATED IMPOSTORS            |
|   |- Ensure NO option rotation allowed if prompt forbids/allows rotation |
|   |- Match black/white fill and parallel hatching angles to neighbors    |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** inspect boundary contacts first → preserve line direction and spacing → test symmetry/repetition → infer any row/column operation using complete examples → apply it uniformly → reject extra unmatched lines. Check whether rotation of an answer tile is allowed; printed orientation is fixed unless instructed otherwise.

No GA facts are needed. For marked-cell exercises, use the 3×3 index 1–9 by rows. A union keeps any mark present; intersection keeps shared marks; XOR keeps marks in exactly one input. The exercise must establish which operation is intended.

## 3. 〰️ Line continuity and edge matching

List which edge points need connections. A line entering at the midpoint must not be continued from a corner. Match both the endpoints and how they connect: two crossing lines are not the same as two non-crossing turns, even if both use all four edge ports.

The proposed tile cannot add a free line ending at an unmarked neighbouring edge unless the pattern specifically permits it. Preserve line thickness/style when those features are part of the supplied drawing.

**தமிழில்:** N,E,S,W என்று முனைகளை மட்டும் பொருத்துவது போதாது; எந்த முனை எதனுடன் இணைகிறது என்பதையும் சரிபார்.

### 🪜 Five worked models

#### Model 1

**Question:** Only a straight vertical line enters the missing tile at N and exits at S. Required connection?

1. The line must continue vertically through the gap.
2. Connect N directly to S.
3. **Answer: N-S vertical segment**

**Check / trap:** A horizontal W-E line misses both boundary contacts.

#### Model 2

**Question:** A straight horizontal line enters at W and exits at E. Required connection?

1. Both contacts lie on the same horizontal line.
2. Join W-E without adding another branch.
3. **Answer: Horizontal segment**

**Check / trap:** A turn N-E fails the W contact.

#### Model 3

**Question:** The surrounding path enters at N and must leave at E, with no other stubs. Required tile?

1. There are two used ports: N and E.
2. Join those as a corner turn; leave S/W blank.
3. **Answer: N-E turn**

**Check / trap:** A cross adds two unsupported branches.

#### Model 4

**Question:** Two independent straight lines pass through the gap, one N-S and one W-E. Required tile?

1. Preserve each line’s opposite-edge pairing.
2. Draw both straight segments through the centre.
3. **Answer: A crossing N-S plus W-E**

**Check / trap:** N-E plus S-W turns use the same ports but change connectivity.

#### Model 5

**Question:** Stubs meet the north-east and south-west corners of a square gap. Is an N-S midpoint segment sufficient?

1. Corner positions differ from edge midpoints.
2. The connector must join the specified diagonal corners.
3. **Answer: No; use the NE-corner to SW-corner diagonal**

**Check / trap:** Similar direction is not enough if endpoints do not meet.

## 4. 🪞 Symmetry and repeating tiles

For vertical symmetry, positions on the missing right side mirror the known left side; for horizontal symmetry, the missing lower side mirrors the upper. If the task asks repetition instead, copy the tile without reflection. Symmetry and repetition are different rules.

```text
Vertical symmetry about the centre column
X . ?      X . X
X . ?  →   X . X
. . ?      . . .
```

**தமிழில்:** மைய அச்சை முதலில் கண்டுபிடி. Mirror completion என்றால் பிரதிபலி; repeated tile என்றால் அதே orientation-ஐ நகலெடு.

### 🪜 Five worked models

#### Model 6

**Question:** A3×3 pattern must be vertically symmetric. Known left marks are 1 and 4; right column is missing. Which right marks are required?

1. Mirror 1→3 and 4→6.
2. Left cell 7 is blank, so right cell 9 stays blank.
3. **Answer: Cells 3 and 6 only**

**Check / trap:** Filling 9 would break the stated symmetry.

#### Model 7

**Question:** Pattern must be horizontally symmetric. Top row marks 1 and 3; bottom row missing. Required bottom marks?

1. Mirror top row to bottom.
2. 1→7 and 3→9; top-middle 2 blank implies 8 blank.
3. **Answer: 7 and 9**

**Check / trap:** Keep the same columns.

#### Model 8

**Question:** Repeating tile sequence is A,B,A,B,A,?. What tile completes it?

1. The period is 2.
2. The even slot repeats B.
3. **Answer: B**

**Check / trap:** Do not reflect B unless reflection is part of its definition.

#### Model 9

**Question:** A border pattern alternates up-arrow, down-arrow. The missing tile follows down-arrow. What comes next?

1. The two-state pattern restarts.
2. After down comes up.
3. **Answer: Up-arrow**

**Check / trap:** A right arrow breaks the observed orientation cycle.

#### Model 10

**Question:** A vertically symmetric whole has a filled mark on the left at cell 4. A candidate puts an outlined mark at 6. Does it complete symmetry including fill?

1. Cell 6 is the correct position.
2. But reflected fill must match the filled source mark.
3. **Answer: No; cell 6 must be filled**

**Check / trap:** Position symmetry alone is insufficient when fill is part of the figure.

## 5. ▦ Matrix rules and overlays

A figure matrix can use the same operation across each row or down each column. Test the operation on all complete rows and columns to which it is claimed to apply. “Overlay” is ambiguous unless retention/cancellation is specified.

For mark sets A,B: union A∪B keeps all occupied cells; intersection A∩B keeps cells occupied in both; XOR keeps cells occupied in just one. Count rules and shape rules may coexist; do not ignore either.

**தமிழில்:** பொதுவான புள்ளி நீங்குகிறதா அல்லது இருக்கிறதா என்பதை முழு உதாரண வரிசைகளில் சோதித்து தான் union/XOR என்று முடிவு செய்.

### 🪜 Five worked models

#### Model 11

**Question:** Each row’s third grid is the union of the first two. Inputs{1,5} and{3,5}. Missing output?

1. Keep cells present in either input.
2. Shared 5 is kept once;1 and 3 are also kept.
3. **Answer: {1,3,5}**

**Check / trap:** Do not count two marks at 5.

#### Model 12

**Question:** Each row uses XOR: shared marks cancel. Inputs{1,5} and{3,5}. Output?

1. Cell 5 occurs in both and is removed.
2. Cells 1 and 3 occur in only one.
3. **Answer: {1,3}**

**Check / trap:** Union would incorrectly retain 5.

#### Model 13

**Question:** Each row keeps only common marks. Inputs{2,4,5} and{4,5,8}. Output?

1. Use intersection.
2. Only 4 and 5 occur in both lists.
3. **Answer: {4,5}**

**Check / trap:** 2 and 8 are not shared.

#### Model 14

**Question:** A displayed rule adds the non-overlapping dot groups from two cells. Counts 2 and 3 give 5; counts 4 and 1 give 5. For counts 3 and 4, output count?

1. Apply the same non-overlapping-group addition.
2. 3+4=7.
3. **Answer: 7 dots**

**Check / trap:** The non-overlap condition matters; shared positions could reduce a union count.

#### Model 15

**Question:** The required rule is union of{1,2} and{2,3}. Options{1,3}, {2}, {1,2,3,5}. Does any fit exactly?

1. The required output is{1,2,3}.
2. First omits 2; second omits 1/3; third adds 5.
3. **Answer: None of the supplied options fits**

**Check / trap:** Do not choose the “closest” drawing if exact completion is required.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Straight line through north and south edge midpoints: required tile?

2. Path through west and south edge midpoints: required connection?

3. Vertical mirror partner of cell 7?

4. Horizontal mirror partner of cell 2?

5. Pattern A,B,C,A,B,?: next?

6. Union of{1,4} and{4,7}?

7. Intersection of{1,4} and{4,7}?

8. XOR of{1,4} and{4,7}?

9. A tile matches endpoints but reconnects the wrong pairs: valid?

10. May an answer tile be rotated if the question forbids rotation?

### Answers and reasons

1. N-S vertical.

2. W-S turn.

3. 9.

4. 8.

5. C.

6. {1,4,7}.

7. {4}.

8. {1,7}.

9. No.

10. No.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Check missing-piece boundaries before guessing an inner motif?

2. Does union remove common marks?

3. Does XOR remove common marks?

4. Is repetition always reflection?

5. If every option fails an exact rule, should you invent an extra exception?

### Answers and reasons

1. Yes.

2. No; it keeps them once.

3. Yes.

4. No.

5. No; flag the defective/incomplete option set.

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

**Coverage:** Line continuity, boundary positions, orientation, symmetry, repeating motifs and missing matrix parts. A complete geometric answer must satisfy every visible boundary and every established internal rule.

**Next in the notes sequence:** R25 — Embedded Figures.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Figural Pattern Completion Quality Checklist

Solve missing-corner matrices cleanly without falling for near-identical rotated tiles:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Center-Junction Anchor** | Locate the exact center vertex of the full square first and confirm which arc, wedge, or dot meets that vertex in the missing quadrant. | [ ] |
| **2** | **Reflection vs. 90-Deg Rotation** | Test horizontal/vertical mirror symmetry between left/right and top/bottom tiles before assuming cyclic rotation. | [ ] |
| **3** | **Diagonal Line Slope** | For the bottom-right quadrant, the main center-to-corner diagonal must run top-left to bottom-right (`\`), NOT `/`. | [ ] |
| **4** | **Boundary Midpoint Continuity** | Trace every straight line or curve approaching the dashed box edge and verify the option enters at the exact same point. | [ ] |
| **5** | **Circle / Diamond Closure** | When four quadrants combine to form a central circle, star, or diamond, trace only that central quarter-arc to cut 2-3 options fast. | [ ] |
| **6** | **Shading Alternation Check** | Check whether diagonally opposite quadrants match shading or alternate black/white around the center. | [ ] |
| **7** | **Line Thickness & Count** | Count parallel stripes or corner ticks so no missing or extra stroke slips past. | [ ] |
| **8** | **3x3 Row-Column Logic** | In 3x3 figural matrices, check Row 1 and Row 2 for addition/XOR subtraction (common lines cancel!) before inferring Cell 9. | [ ] |
| **9** | **Orientation Lock Rule** | Treat options as fixed in orientation unless the question explicitly states rotation is allowed. | [ ] |
| **10** | **Re-Insert Mental Fit** | Mentally drop your chosen option into the blank quadrant and scan the full completed perimeter for breaks. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Pattern Completion to Embedded Figures

- **From [Chapter 23 (R24): Completion of Figural Patterns](23-R24-Completion-of-Figural-Patterns.md) -> [Chapter 24 (R25): Embedded Figures](24-R25-Embedded-Figures.md):** Instead of assembling a missing tile from global symmetry, Chapter 24 reverses the skill—isolating a hidden target wireframe buried inside dense overlapping distraction lines.
