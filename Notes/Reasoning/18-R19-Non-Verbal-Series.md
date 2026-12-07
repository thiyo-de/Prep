# R19 — 🔁 Non-verbal Series | உருவத் தொடர்கள்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

A visual series changes figures from one frame to the next. Track each feature separately: position, orientation, shape, number of elements and fill. A rule fitting only the last two frames is weaker than a rule fitting every supplied transition.

**தமிழில்:** இடம், திரும்பும் திசை, உருவங்களின் எண்ணிக்கை, நிறநிரப்பு ஆகியவற்றை தனித்தனியாகக் கவனி. இரண்டு படங்களுக்கு மட்டும் பொருந்தும் விதியை முழுத் தொடருக்கும் பயன்படுத்தாதே.

Use this fixed 3×3 location key. X is a marked cell; a dot is empty. Coordinates/indices are labels for reading the drawing, not extra series values.

```text
1 2 3       X . .    . . X    . . .    . . .
4 5 6       . . . →  . . . →  . . . →  . . .
7 8 9       . . .    . . .    . . X    X . .
            cell1    cell3    cell9    cell7
```

The illustrated corner marker advances clockwise. **Orientation** means which way a shape points; **position** means where it sits. They can change independently.

### 1.1 Master Architecture Flowchart — Frame-by-Frame Visual Tracking Engine

```text
+--------------------------------------------------------------------------+
| STEP 1: TRACK ONE ELEMENT AT A TIME (NEVER STARE AT WHOLE BOX)           |
|   |- Select Anchor Symbol (dot, arrow, star) across Frames 1 -> 2 -> 3   |
+--------------------------------------------------------------------------+
| STEP 2: IDENTIFY THE 4 VISUAL TRANSFORMATION AXES                        |
|   |- Axis 1 ROTATION    : CW vs. CCW | constant (45/90) vs. +45, +90...  |
|   |- Axis 2 MOVEMENT    : Corner-step / Half-side jump around border     |
|   |- Axis 3 COUNT/SIDES : +1 / -1 lines, dots, or polygon sides (3->4->5 |
|   |- Axis 4 SHADING/SWAP: Black<->White flip, inside-out, or 1->3->5 cyc |
+--------------------------------------------------------------------------+
| STEP 3: ELIMINATE OPTIONS BY HIGHEST-CONFIDENCE AXIS FIRST               |
|   |- Eliminate wrong orientation -> check position -> verify minor symbo |
|   |- Spot Alternating Series (1->3->5 and 2->4) if consecutive steps sta |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** list features → compare frames 1→2 and 2→3 → test the candidate on every frame → check whether odd/even frames form separate tracks → predict before matching options → recheck exceptions. No finite sequence determines an arbitrary mathematical continuation uniquely; these exercises use the stated simple consistent transformations. If two equally supported rules select different options, flag the ambiguity.

No GA/GK is needed. Know clockwise/anticlockwise, quarter/half-turn and counting. A filled marker stays filled under rotation unless fill is a separately changing feature.

## 3. ↪️ Position cycles and orientation changes

For a 3×3 grid a 90° clockwise rotation maps corners 1→3→9→7→1 and edge middles 2→6→8→4→2; centre 5 stays fixed. For an n×n grid, (row,column)→(column,n+1−row). This moves every mark together; do not rotate only one convenient element.

An arrow turning clockwise follows **up → right → down → left → up**. These words describe the arrow's successive orientations; the separators show the order.

**தமிழில்:** ஒரு quarter-turn என்பது90°. மையத்தில் இருக்கும் குறி நகராமல் இருக்கலாம்; அதனால் முழு rotation இல்லை என்று முடிவு செய்யாதே.

### 🪜 Five worked models

#### Model 1

**Question:** Corner marker positions are 1,3,9,7. Continue the clockwise cycle.

1. The same 90° clockwise move holds at every step.
2. After 7 the cycle returns to 1.
3. **Answer: Cell 1**

**Check / trap:** A jump to 3 would skip a step.

#### Model 2

**Question:** An arrow points up, right, down. Continue the repeated quarter-turn.

1. Each frame turns clockwise 90°.
2. Down rotated clockwise points left.
3. **Answer: Left arrow**

**Check / trap:** Do not continue rotating the position instead of the arrow’s orientation.

#### Model 3

**Question:** Edge-middle marker positions 2,6,8. Next?

1. These follow the edge-midpoint clockwise cycle.
2. 8→4 under 90° clockwise rotation.
3. **Answer: Cell 4**

**Check / trap:** Cell 7 is a corner, so it changes the track.

#### Model 4

**Question:** Marked cells are {1,2}, then {3,6}, then {8,9}. Apply the same rigid rotation once more.

1. Each frame is a 90° clockwise rotation of the previous.
2. 8→4 and 9→7.
3. **Answer: {4,7}**

**Check / trap:** Transform both marks; order in the written set is irrelevant.

#### Model 5

**Question:** A single marker at centre 5 stays at 5 in all frames. Does that alone prove a 90° rotation rule?

1. Centre 5 is fixed by many transformations and by no movement.
2. Several rules give the same observed centre-only frames.
3. **Answer: No; the motion rule is not identifiable from this feature**

**Check / trap:** A symmetric figure may hide a rotation.

## 4. 🔢 Counts, fill and independent features

Make a feature table: frame / count / fill / orientation. Differences in count may be constant or alternate, but must match all supplied transitions. O denotes an outlined circle, X a filled marker in the symbolic exercises; these are deliberate type codes, not letters to alphabetise.

Fill may toggle while position moves. If two features follow different cycles, compute both before selecting an option. Counting visible outlines and filled objects separately prevents one change from concealing another.

**தமிழில்:** ஒவ்வொரு படத்திலும் எத்தனை உருவங்கள்? எத்தனை நிரப்பப்பட்டவை? என்று எண்ணி எழுது. நிறம் மாறினால் புதிய உருவம் சேர்க்கப்பட்டது என்று எண்ணாதே.

### 🪜 Five worked models

#### Model 6

**Question:** Frames contain 1,2,3,4 dots, with the same one-dot addition each time. Next count?

1. The explicit transformation adds one dot.
2. 4+1=5.
3. **Answer: 5 dots**

**Check / trap:** This assumes the stated addition rule, not an arbitrary next number.

#### Model 7

**Question:** Fill alternates outline, filled, outline, filled. Next fill?

1. There is a two-state toggle.
2. After filled comes outline.
3. **Answer: Outline**

**Check / trap:** Position information is not needed for this feature.

#### Model 8

**Question:** A marker follows positions 1,3,9 and fills outline,filled,outline. Continue both cycles.

1. Position turns clockwise:9→7.
2. Fill toggles outline→filled.
3. **Answer: Filled marker at 7**

**Check / trap:** An outline at 7 gets position right but fill wrong.

#### Model 9

**Question:** Dot counts 2,4,6; line counts 3,3,3. Under “add 2 dots, preserve lines”, next counts?

1. Track the two features separately.
2. Dots 6+2=8; lines remain 3.
3. **Answer: 8 dots and 3 lines**

**Check / trap:** Do not increase every count just because one grows.

#### Model 10

**Question:** Count is 1 in every frame, but the shape changes circle,square,triangle,circle. Next under that shape cycle?

1. The invariant count does not identify the changing feature.
2. The three-shape cycle restarts with square.
3. **Answer: One square**

**Check / trap:** A second circle violates the supplied cycle.

## 5. 🧵 Alternating tracks and combined trends

Interleaving means positions 1,3,5… form one track and 2,4,6… another. Write the frame numbers above the figures before separating them. Do not compare only consecutive frames if the same category returns every other frame.

Track rules independently, then restore the original frame order. Odd/even means frame number, not the number of objects inside the frame.

**தமிழில்:**1,3,5 படங்களை ஒரு வரிசையாகவும்2,4,6 படங்களை இன்னொரு வரிசையாகவும் எழுதிப் பார். எந்த வரிசையின் அடுத்த படம் கேட்டுள்ளது என்று கவனி.

### 🪜 Five worked models

#### Model 11

**Question:** Frames alternate circles and squares: circle,square,circle,square,circle. Next category?

1. Even-numbered frames are squares.
2. The next frame is 6, even.
3. **Answer: Square**

**Check / trap:** Do not continue the circle-only subsequence at frame 6.

#### Model 12

**Question:** Frames: circle 1 dot, square 2 dots, circle 2 dots, square 4 dots, circle 3 dots. Next under the two growth tracks?

1. Circle counts increase 1; square counts increase 2.
2. Frame 6 belongs to the square track:2,4,6.
3. **Answer: Square with 6 dots**

**Check / trap:** The odd-frame count 3 is not the base for the square track.

#### Model 13

**Question:** Marker positions by frame:1,9,3,7,9,1. Odd track moves clockwise corners; even track also clockwise corners. Position in frame 7?

1. Odd frames are 1,3,9.
2. Their next clockwise corner is 7.
3. **Answer: Cell 7**

**Check / trap:** Frame 6’s 1 belongs to the other track.

#### Model 14

**Question:** Odd frames point up,right,down; even frames are always a blank circle. What is frame 7?

1. Frame 7 is the fourth odd-track term.
2. Clockwise arrow sequence continues to left.
3. **Answer: Left arrow**

**Check / trap:** The blank even-track circle does not determine frame 7.

#### Model 15

**Question:** Frames 1 and 3 match a proposed rule, but frames 2,4,6 contradict its claimed even-track rule. Is the whole solution validated?

1. Both tracks are part of the same series.
2. A contradiction on the even track invalidates the combined proposal.
3. **Answer: No**

**Check / trap:** One correctly predicted feature cannot excuse a broken supplied transition.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Clockwise corner cycle 1,3,9,7: next?

2. Clockwise edge cycle 4,2,6: next?

3. Arrow right,down,left: next under 90° clockwise turns?

4. Rotate marked cells{1,5} clockwise 90°.

5. Outline/filled toggle: filled,outline,filled: next?

6. Add 3 dots each frame:2,5,8: next?

7. Alternate circle/triangle starting circle: frame 6 category?

8. Odd counts 1,2,3; even counts 10,20. Frame 6 count under these separate +1/+10 tracks?

9. A figure’s position is fixed but arrow direction changes. Which feature changes?

10. Should a candidate rule be checked on every supplied transition?

### Answers and reasons

1. 1.

2. 8.

3. Up.

4. {3,5}; centre fixed.

5. Outline.

6. 11.

7. Triangle.

8. 30.

9. Orientation.

10. Yes; a last-pair match is insufficient.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Degrees in a quarter-turn?

2. Which cell stays fixed under a 3×3 rotation?

3. Does a fill change necessarily change object count?

4. Odd frame numbers begin with?

5. Two equally supported rules give different options: invent a preference?

### Answers and reasons

1. 90°.

2. 5.

3. No.

4. 1,3,5.

5. No; identify the ambiguity or missing constraint.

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

**Coverage:** Position, rotation, counts, fill, alternating visual tracks and combined trends. The text-grid figures preserve exact transformations; actual PYQs with detailed shapes still need visual practice from verified sources.

**Next in the notes sequence:** R20 — Non-verbal Analogy.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Non-Verbal Series Quality Checklist

Confirm visual sequence predictions quickly using these 10 element-tracking checks:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Single-Element Isolation** | Isolate the fastest-moving or clearest arrow/dot first to eliminate 2-3 options in 5 seconds. | [ ] |
| **2** | **Clockwise vs. Counter-Clockwise** | Separate global frame rotation from local spin of an internal arrow or head. | [ ] |
| **3** | **Progressive Angle Step Check** | Test whether rotation is constant (`+90 deg`) or accelerating (`+45, +90, +135, +180`). | [ ] |
| **4** | **Perimeter Jump Distance** | Track half-side vs. full-corner steps along the square perimeter cleanly. | [ ] |
| **5** | **Alternating Odds/Evens Check** | If Frame 1 -> 2 looks unrelated, compare Frame 1 -> 3 -> 5 and Frame 2 -> 4 immediately. | [ ] |
| **6** | **Polygon Side Progression** | Count sides of nested shapes (Triangle=3, Square=4, Pentagon=5, Hexagon=6) and watch reversals. | [ ] |
| **7** | **Addition / Deletion Cycle** | Verify whether a new line/petals appears every step OR rotates while changing shading. | [ ] |
| **8** | **Positional Swap Permutation** | Label fixed screen slots `1,2,3,4` to trace multi-symbol swaps (`1->2->4->3`) without losing track. | [ ] |
| **9** | **Shading Alternation Parity** | Check black/white fill and hatching direction on the surviving 2 candidate options. | [ ] |
| **10** | **Final Minor-Detail Verification** | Before clicking, check tiny arrowheads, ticks, or dot counts that distinguish the last two options. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Non-Verbal Series to Analogy

- **From [Chapter 18 (R19): Non-Verbal Series](18-R19-Non-Verbal-Series.md) -> [Chapter 19 (R20): Non-Verbal Analogy](19-R20-Non-Verbal-Analogy.md):** Instead of chaining 4-5 sequential transitions, Non-Verbal Analogy applies one crisp visual rule `A -> B` directly onto `C -> ?`.
