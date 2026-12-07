# R05 — 🧭 Direction & Distance | திசையும் தொலைவும்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

A route question tracks two separate things: **where you are** and **which way you face**. Turning changes facing; walking changes position. A person can return to the start while facing a different direction.

**தமிழில்:** நிற்கும் இடமும் முகம் நோக்கும் திசையும் வேறு. திரும்புவது மட்டும் இடத்தை மாற்றாது. பாதை முழுவதும் நடந்த தொலைவும் தொடக்க–முடிவு நேர்த் தொலைவும் வேறு.

```text
             N (+y)
               ↑
 W (−x)  ←   (0,0)   → E (+x)
               ↓
             S (−y)
```

North-east means both east and north of the reference point. It does not by itself say the two distances are equal. A bearing exactly 45° east of north does specify equal components.

**Vocabulary:** clockwise = கடிகாரத் திசை; anticlockwise = எதிர்க் கடிகாரத் திசை; displacement = தொடக்கத்திலிருந்து முடிவுக்கான இடமாற்றம்; perpendicular = செங்குத்தான; reference point = ஒப்பிடும் இடம்.

### 1.1 Master Architecture Flowchart — Vector Net-Displacement & Turn Compass

```text
+--------------------------------------------------------------------------+
| STEP 1: INITIALIZE COMPASS FRAME & CHOOSE METHOD                         |
|   |- Facing N: Right = E (+x), Left = W (-x) | 90 deg turn per L/R       |
|   |- Pure Rotation/Final Heading? -> Cancel L/R pairs & sum net angle    |
|   |- Distance / Bearing from Start? -> Track (dx, dy) coordinates cleanl |
+--------------------------------------------------------------------------+
| STEP 2: COMPUTE NET COORDINATES & HYPOTENUSE                             |
|   |- dx = Total East - Total West   | dy = Total North - Total South     |
|   |- Straight Distance = sqrt(dx^2 + dy^2) (check 3-4-5, 5-12-13, 8-15-1 |
|   |- Total Distance    = sum of every individual path segment walked     |
+--------------------------------------------------------------------------+
| STEP 3: HANDLE SHADOW, CLOCK-FACE & TILTED-COMPASS TRAPS                 |
|   |- Sunrise (Sun in E) -> Shadow falls West  (R = South if facing N)    |
|   |- Sunset  (Sun in W) -> Shadow falls East  (R = North if facing N)    |
|   |- Tilted Compass     : Find global angle shift (+45/+90/+135), apply  |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** fix the map axes → note the starting facing → process turns from the walker’s viewpoint → update coordinates for each move → identify the requested reference point → answer direction, facing, route length or direct distance as asked.

Prerequisites: signed addition and Pythagoras for perpendicular components. No separate GA facts are needed. North is shown upward by convention in these diagrams. If the question rotates the map or provides a north arrow, follow that arrow. Left/right are relative to the person’s facing, not automatically west/east.

## 3. ↪️ Facing and turns

For quarter-turns, use the clockwise ring **N → E → S → W → N**. Right = one step forward; left = one step backward; about-turn = two steps. Four quarter-turns return to the same facing. For 45° turns use N, NE, E, SE, S, SW, W, NW.

**தமிழில்:** வடக்கு பார்த்தால் மட்டும் வலது கிழக்கு. தெற்கு பார்த்தால் வலது மேற்கு. ஒவ்வொரு திருப்பத்திற்குப் பிறகும் புதிய முகத்திசையை எழுதுங்கள்.

### 🪜 Five worked models

#### Model 1

**Question:** Facing north, turn right. New facing?

1. Right is clockwise by 90°.
2. N → E.
3. **Answer: East**

**Check / trap:** No walking was stated, so position is unchanged.

#### Model 2

**Question:** Facing south, turn left. New facing?

1. Left is anticlockwise by 90°.
2. S → E.
3. **Answer: East**

**Check / trap:** Page-left is west, but the walker’s left here is east.

#### Model 3

**Question:** Facing west, turn right twice. New facing?

1. First right: W → N.
2. Second right: N → E.
3. **Answer: East**

**Check / trap:** Two quarter-turns equal an about-turn.

#### Model 4

**Question:** Facing north-east, turn clockwise 135°. New facing?

1. 135° is three 45° steps.
2. NE → E → SE → S.
3. **Answer: South**

**Check / trap:** Use the eight-direction ring, not only the four cardinal directions.

#### Model 5

**Question:** Facing east, make five right quarter-turns. New facing?

1. Four right turns restore east.
2. One remaining right turn gives south.
3. **Answer: South**

**Check / trap:** Reduce turn count modulo 4, but only for 90° steps.

## 4. 📍 Routes, coordinates and relative positions

Use (x,y) for east-west and north-south position. Start at (0,0). East adds to x; west subtracts. North adds to y; south subtracts. For “A relative to B”, calculate **A−B**, not B−A.

Track a route in a table: move / facing / x / y. A negative x means west, not a negative physical distance. With final (0,0), there is no directional displacement from the start.

**தமிழில்:** கிழக்கு +x, மேற்கு −x, வடக்கு +y, தெற்கு −y. ‘B-இலிருந்து A எங்கே?’ என்றால் A-வின் coordinates-இலிருந்து B-யை கழிக்கவும்.

### 🪜 Five worked models

#### Model 6

**Question:** Walk 4 m east, then 3 m north. Final position relative to start?

1. Start (0,0); after east reach (4,0).
2. North gives (4,3): both components positive.
3. **Answer: North-east**

**Check / trap:** This asks direction, not distance.

#### Model 7

**Question:** Walk 7 m north and 10 m south. Final position?

1. North-south component is 7−10.
2. Final y=−3, x=0.
3. **Answer: 3 m south of start**

**Check / trap:** Travelled distance is 17 m, not 3 m.

#### Model 8

**Question:** Facing east, walk 5 m; turn left and walk 2 m; turn left and walk 5 m. Final facing and location?

1. Facing sequence E → N → W.
2. Coordinates (5,0) → (5,2) → (0,2).
3. **Answer: Facing west, 2 m north of start**

**Check / trap:** Location north does not mean facing north.

#### Model 9

**Question:** A=(2,5), B=(6,1). Where is A relative to B?

1. Subtract B from A.
2. (2−6,5−1)=(−4,4).
3. **Answer: North-west**

**Check / trap:** Reversing the subtraction would give south-east.

#### Model 10

**Question:** Walk 3 m east, 4 m south, 3 m west and 4 m north. Which direction is the finish from the start?

1. East/west cancel and north/south cancel.
2. Final coordinates are (0,0).
3. **Answer: At the starting point; no displacement direction**

**Check / trap:** Do not report north just because the last move was north.

## 5. 📐 Route length and shortest distance

Route length adds every segment. On an unobstructed flat plane, straight-line distance is √(x²+y²), because the perpendicular east-west and north-south components form a right triangle. Common triples: 3-4-5, 5-12-13, 8-15-17; scaled triples also work.

“Shortest” depends on allowed movement. If travel is restricted to north/south/east/west grid streets, the shortest unobstructed route is |x|+|y|. Walls, rivers or blocked streets need their actual map; do not assume a diagonal route is usable.

**தமிழில்:** திறந்த வெளியில் நேர்க்கோடு தான் குறைந்த தொலைவு. சாலையில் மட்டும் செல்ல வேண்டும் என்றால் அதற்கான கட்டுப்பாட்டைப் பின்பற்று.

### 🪜 Five worked models

#### Model 11

**Question:** Walk 3 m east then 4 m north. Give route length and direct distance.

1. Route=3+4=7.
2. Direct=√(3²+4²)=√25=5.
3. **Answer: 7 m route; 5 m direct**

**Check / trap:** The two requested measurements are different.

#### Model 12

**Question:** A finish is 5 km west and 12 km north of start. Direct distance?

1. Signs determine direction; squared magnitudes determine length.
2. √(25+144)=√169.
3. **Answer: 13 km**

**Check / trap:** Do not subtract the two component lengths.

#### Model 13

**Question:** Walk 8 m east, 6 m north, then 8 m west. Direct distance?

1. Final coordinates are (0,6).
2. Only the north component remains.
3. **Answer: 6 m**

**Check / trap:** The 22 m walked is the route length.

#### Model 14

**Question:** A destination is 3 blocks east and 4 blocks north. Only axis-aligned streets may be used, with no closures. Shortest street route?

1. Any route must cover at least 3 horizontal and 4 vertical blocks.
2. A monotone route achieves 3+4.
3. **Answer: 7 blocks**

**Check / trap:** The 5-block diagonal is not an allowed street route.

#### Model 15

**Question:** Finish is (6,8) m. What vector and distance take you directly back to (0,0)?

1. Return vector is start minus finish: (−6,−8).
2. Distance=√(36+64)=10.
3. **Answer: 10 m south-west, with components 6 m west and 8 m south**

**Check / trap:** A return direction reverses both components.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Facing west, turn left.

2. Facing south, turn right.

3. Facing north, turn 180°.

4. Walk 9 east and 4 west. Position?

5. Walk 6 north and 8 east. Direct distance?

6. Walk 6 north and 8 east. Route length?

7. A=(1,1), B=(4,5). A relative to B?

8. Walk east 2, north 2, west 2. Final direction from start?

9. Facing east, turn clockwise 270°.

10. A square route returns to the start. Direct distance from start?

### Answers and reasons

1. South; W → S anticlockwise.

2. West.

3. South.

4. 5 units east.

5. 10 units; √(36+64).

6. 14 units.

7. South-west; difference (−3,−4).

8. North.

9. North; three right turns.

10. 0; route length may be positive.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Facing north, turn left.

2. Facing east, turn left.

3. Move 5 m north then 2 m south. Final displacement?

4. Perpendicular components 8 and 15: direct distance?

5. Does the final direction faced always equal the direction from start?

### Answers and reasons

1. West.

2. North.

3. 3 m north.

4. 17; √289.

5. No; they describe different things.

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

**Boundary:** Compass directions, turns, position, displacement and constrained shortest routes are covered. If a source adds sunlight/shadow questions, use its stated sun direction; sunrise is not due east on every date and location, so do not turn a classroom simplification into a universal astronomical rule.

**Next in the notes sequence:** R06 — Calendars, Dates & Clocks.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Direction & Distance Quality Checklist

Verify heading, displacement, and shadow clues with these 10 checkpoints:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Left/Right Facing Adjustment** | Confirm the current heading before taking Left or Right; South-facing Right points West, not East. | [ ] |
| **2** | **Cancellation Shortcut** | When only final facing direction is asked, cancel each 90-degree Left with a 90-degree Right first. | [ ] |
| **3** | **Total vs. Shortest Distance** | Distinguish total path covered ($\sum d_i$) from shortest aerial distance ($\sqrt{\Delta x^2 + \Delta y^2}$). | [ ] |
| **4** | **Pythagorean Triples Recognition** | Spot `(3,4,5)`, `(5,12,13)`, `(6,8,10)`, `(8,15,17)`, and `(7,24,25)` to save square-root time. | [ ] |
| **5** | **Reference Frame Direction** | Check carefully: "A with respect to B" places the compass center on B, looking toward A. | [ ] |
| **6** | **Sunrise / Sunset Shadow Rule** | Morning shadow always points West; Evening shadow always points East; Noon (12:00) has no directional shadow. | [ ] |
| **7** | **Left/Right Shadow Alignment** | Wait until the person faces North or South to get clean Left/Right shadows; East/West facing makes shadows front/back. | [ ] |
| **8** | **Shifted Compass Naming** | If "North becomes North-East", compute the exact degree rotation (+45 deg CW) and apply identically to the target direction. | [ ] |
| **9** | **Clock-Hand Direction Map** | Map 12 = North, 3 = East, 6 = South, 9 = West, then rotate if clock orientation is shifted. | [ ] |
| **10** | **Proportional Drawing Scale** | Keep 10m vs. 20m line lengths roughly proportional on rough work so quadrant guesses stay accurate. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Direction & Distance to Calendars & Clocks

- **From [Chapter 11 (R05): Direction & Distance](11-R05-Direction-and-Distance.md) -> [Chapter 12 (R06): Calendars, Dates & Clocks](12-R06-Calendars-Dates-and-Clocks.md):** Angular rotation mechanics (`90 deg`, `45 deg`, CW/CCW) carry straight into clock-hand relative speed (`5.5 deg/min`), while cyclic modulo tracking shifts to 7-day calendar odd-day arithmetic.
