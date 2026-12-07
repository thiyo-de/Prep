# R25 — 🕵️ Embedded Figures | மறைந்துள்ள உருவங்கள்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **10 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

An embedded-figure question asks whether the target’s lines can be traced inside a larger drawing. Extra lines may cross or extend through the target; ignore them only if the question permits that normal hidden-figure convention. Never invent a missing target segment.

**தமிழில்:** பெரிய படத்திற்குள் சிறிய உருவத்தின் எல்லா கோடுகளையும் தொடர்ச்சியாகக் கண்டுபிடிக்க வேண்டும். அதிகப்படியான கோடுகளைப் புறக்கணிக்கலாம்; இல்லாத கோட்டை மனதில் சேர்க்கக் கூடாது.

**Terms:** target = தேடும் உருவம்; host = பெரிய பின்னணி உருவம்; trace = கோட்டைப் பின்தொடர்; junction = இணைவு; proportion = நீள விகிதம்; translation = சுழற்றாமல் இடமாற்றம்; uniform scale = எல்லா நீளங்களையும் ஒரே விகிதத்தில் மாற்றுதல்.

Use this complete 2×2 unit-cell host. Only horizontal and vertical grid segments are drawn; no diagonals:

```text
A---B---C     y=2
|   |   |
D---E---F     y=1
|   |   |
G---H---I     y=0
x=0 x=1 x=2
```

Coordinates make the diagrams exact: A=(0,2), B=(1,2), … I=(2,0). A long straight line can pass through an intermediate labelled point.

### 1.1 Master Architecture Flowchart — Sub-Graph Skeleton Extraction & Rotation Gate

```text
+--------------------------------------------------------------------------+
| STEP 1: READ THE PROMPT FOR THE ROTATION RULE FIRST!                     |
|   |- "Rotation is NOT allowed" -> Match exact angles & orientation ONLY  |
|   |- "Rotation IS allowed"     -> Permit 90/180/45 deg turns (NO mirror  |
+--------------------------------------------------------------------------+
| STEP 2: IDENTIFY THE RAREST UNIQUE SUB-FEATURE OF THE TARGET SHAPE       |
|   |- Pick an unusual slant angle, acute corner, stepped notch, or Z-bend |
|   |- Ignore generic horizontal/vertical outer frames first               |
+--------------------------------------------------------------------------+
| STEP 3: TRACE CONTINUOUS CONNECTED VERTICES & PROPORTIONS                |
|   |- All segments must connect in EXACT topological order & aspect ratio |
|   |- Do NOT confuse Type A (Find target X inside options) with Type B    |
|        (Find which option figure is hidden inside main complex diagram X |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** read allowed rotation/reflection/scaling → find a distinctive target corner or unequal arm → trace every required segment → compare lengths/angles and connections → check closure if required → reject lookalikes with one missing or stretched piece.

No GK is needed. Do not assume “embedded” automatically permits reflection or resizing. The original exercises below state permissions. A target need not be an isolated component: host lines may continue beyond its endpoints when extra lines are explicitly ignored.

## 3. ✏️ Trace the complete target, ignoring allowed extra lines

Break a target into an ordered route of vertices, such as long vertical side → short horizontal side. Starting at a distinctive right angle is easier than searching for the whole silhouette at once. For closed shapes return to the start along existing segments.

In the displayed host, the line A-G is present through D; A-C is present through B. A-I is absent because it would be diagonal. A path that zigzags along the grid is not a substitute for a straight diagonal.

**தமிழில்:** கோடுகளுக்கு நடுவில் மற்றொரு label இருப்பதால் நீண்ட நேர்கோடு முறியாது. ஆனால் வளைந்து செல்லும் பாதையை ஒரே நேர்கோடாகக் கருதாதே.

### 🪜 Five worked models

#### Model 1

**Question:** Target is an L: go 2 units vertically up, then 1 unit right. Find it in the host without rotation or scaling.

1. Start at G; the full vertical route G-D-A has length 2.
2. Then A-B has length 1 to the right.
3. **Answer: Trace G→A→B**

**Check / trap:** Intermediate D does not break the straight long side.

#### Model 2

**Question:** Find a unit square in the host, ignoring extra lines.

1. Choose A,B,E,D as consecutive corners.
2. AB,BE,ED,DA are all present and length 1.
3. **Answer: A-B-E-D-A**

**Check / trap:** Lines extending from B/D/E do not invalidate a permitted embedded square.

#### Model 3

**Question:** Target triangle uses vertices G,A,C. Is it present in the original host?

1. GA and AC are drawn.
2. CG is a diagonal, and the host has no diagonal segments.
3. **Answer: No**

**Check / trap:** Two correct sides do not complete a triangle.

#### Model 4

**Question:** Add the full diagonal G-C to the host. Is triangle G-A-C now present?

1. The two axis-aligned sides were already present.
2. The added diagonal supplies the missing straight side.
3. **Answer: Yes**

**Check / trap:** The answer changes because an actual segment was added, not because we imagined one.

#### Model 5

**Question:** Target is a right-angle path A-D-E. Host line D-E continues to F. If extra lines may be ignored, is the target present?

1. AD and DE are both drawn.
2. Ending the trace at E does not require the host line to stop there.
3. **Answer: Yes**

**Check / trap:** Do not demand an isolated target when the instructions allow extra lines.

## 4. 📐 Permitted orientations and exact proportions

A translation preserves orientation; rotation changes orientation but preserves lengths and handedness; reflection reverses handedness. Uniform scaling preserves ratios and angles but changes absolute size. Stretching one dimension differently changes the target.

For unequal-arm shapes, label the long and short arm before comparing. A90°-rotated 2-by-1 L can occupy a 1-by-2 bounding box, but its long arm still has length 2. Reflections are not to be accepted merely because both figures have one long and one short arm.

**தமிழில்:** நீளமான பக்கம் எது, குறுகிய பக்கம் எது என்று குறி.2:1 விகிதம்4:2 ஆகலாம்;3:2 அதே விகிதம் அல்ல.

### 🪜 Five worked models

#### Model 6

**Question:** Target path:(0,0)→(0,2)→(1,2). Candidate:(0,1)→(2,1)→(2,0). Rotation and translation allowed; no scaling. Match?

1. Rotate target 90° clockwise: (0,0)→(2,0)→(2,−1).
2. Translate up 1 to get the candidate exactly.
3. **Answer: Yes**

**Check / trap:** The 2-unit and 1-unit arms retain their lengths.

#### Model 7

**Question:** Same target and candidate, but only translation is allowed. Match?

1. A translation cannot turn a vertical long arm horizontal.
2. The candidate requires the rotation used in the previous model.
3. **Answer: No**

**Check / trap:** Permissions are part of the problem, not optional conveniences.

#### Model 8

**Question:** Target right-angle arms are 2 and 1. Candidate has corresponding arms 4 and 2. Uniform scaling is allowed. Match?

1. Both arms are multiplied by 2.
2. The right angle and 2:1 ratio are preserved.
3. **Answer: Yes**

**Check / trap:** Scale must apply equally to every length.

#### Model 9

**Question:** Target corresponding arms 2 and 1; candidate 3 and 2. Only uniform scaling allowed. Match?

1. Required scale factors would be 3/2 and 2/1.
2. They differ, so no single scale produces both arms.
3. **Answer: No**

**Check / trap:** Similar-looking right angles do not prove equal proportions.

#### Model 10

**Question:** Target:(0,0)→(0,2)→(1,2). Candidate is its reflection across x=0:(0,0)→(0,2)→(−1,2). Only rotations/translations allowed. Match?

1. The long arm and short arm are distinguishable by length.
2. Reflection reverses the turn between those directed long-to-short arms; proper rotation cannot do that.
3. **Answer: No**

**Check / trap:** If reflection were explicitly allowed, it would match.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. In the original grid, is outer square A-C-I-G present?

2. Is diagonal A-I present without adding any lines?

3. Does a target side A-C fail because B lies on it?

4. Can a bent grid path replace a missing straight diagonal?

5. If extra lines may be ignored, must the target be an isolated component?

6. Can translation alone rotate an L?

7. Uniformly scale arms 3 and 2 by 2. New lengths?

8. Arms 3:2 versus 6:4: same ratio?

9. Arms 3:2 versus 6:5: same ratio?

10. Can a mirror version be accepted when reflection is forbidden?

### Answers and reasons

1. Yes; each side is a complete 2-unit grid boundary.

2. No.

3. No; it remains a continuous straight segment.

4. No.

5. No.

6. No.

7. 6 and 4.

8. Yes.

9. No.

10. No, unless the target itself is reflection-symmetric under an allowed transformation.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Must every required target segment actually be present?

2. Should rotation permission be checked first?

3. Does uniform scaling preserve angles?

4. Does arbitrary stretching preserve all proportions?

5. One matching corner alone proves the whole target is embedded?

### Answers and reasons

1. Yes.

2. Yes.

3. Yes.

4. No.

5. No; trace every side.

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

**Coverage:** Hidden targets, extra-line handling, continuous segments, orientation, reflection restrictions and proportional matching. Complex host diagrams should be traced using their visible lines; a label-only resemblance is not evidence of an embedded target.

**Next in the notes sequence:** R26 — Deviating Figures.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Embedded Figures Quality Checklist

Verify hidden wireframes accurately and beat optical camouflage with these 10 checks:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Prompt Rotation Check** | Check explicitly whether "rotation is NOT allowed" or allowed; 80% of mistakes happen by rotating a locked figure. | [ ] |
| **2** | **Prompt Direction Check (Type A vs. B)** | Confirm whether you are finding **X inside Options** or finding **which Option sits inside X**. | [ ] |
| **3** | **Unique Signature Feature** | Anchor on the rarest slant, hook, acute junction, or diagonal corner rather than common horizontal/vertical lines. | [ ] |
| **4** | **Vertex Connectivity Trace** | Verify every corner of the hidden figure meets at a real continuous line intersection—no imaginary gaps! | [ ] |
| **5** | **Exact Angle & Slope Match** | Ensure a 45-degree slant in the target is not matched against a much steeper 70-degree strut. | [ ] |
| **6** | **Proportional Ratio Guard** | Reject matches where a square becomes an elongated rectangle or a midpoint shifts far off-center. | [ ] |
| **7** | **No Mirror-Flip Substitution** | Even when rotation is permitted, a **mirror reflection** of an asymmetric hook/letter is INVALID unless stated. | [ ] |
| **8** | **Camouflage Crossing Filter** | Mentally dim extra crossing lines outside the traced path; crossing lines may touch through without breaking the path. | [ ] |
| **9** | **Scale Consistency** | Verify relative lengths (e.g., upper stem shorter than base arm) match the target geometry cleanly. | [ ] |
| **10** | **Full-Stroke Re-Trace** | Trace the target stroke-by-stroke with your pen tip on the screen/diagram from start to end before confirming. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Embedded Figures to Deviating Figures

- **From [Chapter 24 (R25): Embedded Figures](24-R25-Embedded-Figures.md) -> [Chapter 25 (R26): Deviating Figures](25-R26-Deviating-Figures.md):** Precision angle, segment, and visual rule tracking culminates in Chapter 25 (`R26`), where you pinpoint **which figure breaks a multi-step sequence, spatial rule, or visual law**.
