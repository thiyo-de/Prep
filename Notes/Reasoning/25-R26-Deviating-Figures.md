# R26 — ⚠️ Deviating Figures | விதியிலிருந்து மாறுபடும் உருவங்கள்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **10 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

This checklist label covers spotting a figure that breaks an established visual rule. It overlaps with classification and wrong-term series; the actual question wording decides whether to find an odd member, a wrong position, or a corrected replacement. It is not a claim that every source uses a separate standard question type called “deviation”.

**தமிழில்:** எந்த படம் விதியை மீறுகிறது, அதன் இடம் என்ன, அதை எப்படித் திருத்த வேண்டும் என்பதில் கேள்வி எதை கேட்கிறது என்று முதலில் பார்.

**Terms:** deviation = விதியிலிருந்து விலகல்; mismatch = பொருத்தமின்மை; invariant = மாறாத பண்பு; expected = விதிப்படி வரவேண்டியது; correction = சரிசெய்தல்.

Example, with a stated clockwise corner cycle:

```text
Frame       1   2   3   4
Expected    1   3   9   7    cell positions
Observed    1   3   7   7
                    ^
             Frame3 breaks the rule; replace7 with9.
```

Cell indices use the 3×3 row-wise grid 1–9 from R19. The index is a way to describe the picture precisely.

### 1.1 Master Architecture Flowchart — Sequence-Break & Rule-Violation Detector

```text
+--------------------------------------------------------------------------+
| STEP 1: IDENTIFY THE DEVIATION FORMAT (WRONG-ONE IN SERIES vs. ODD SET)  |
|   |- Format A: Ordered figures (A-B-C-D-E) -> Find frame breaking rule   |
|   |- Format B: Unordered group (1-2-3-4-5) -> Find figure breaking invar |
+--------------------------------------------------------------------------+
| STEP 2: ESTABLISH THE TRUE RULE USING >= 3 CONFORMING FIGURES            |
|   |- Check 1: Rotation direction / angle progression across frames       |
|   |- Check 2: Position step of moving dots / arrows / shading flip       |
|   |- Check 3: Element count, intersections, symmetry, or handedness      |
+--------------------------------------------------------------------------+
| STEP 3: SEPARATE END-FRAME VIOLATION vs. MIDDLE-FRAME DEVIATION          |
|   |- If Frame 3 breaks the path from 2 -> 4, verify Frame 2 -> 4 matches |
|        the expected 2-step jump so you don't blame Frame 4 by mistake!   |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** determine the required common/sequence rule → predict every figure under that rule → compare features one by one → locate all mismatches → check whether the requested number of errors is consistent → report figure/position/correction exactly as asked.

No GK is needed. Use the same rotation, reflection, count and fill checks from [R19](18-R19-Non-Verbal-Series.md) and [R21](20-R21-Non-Verbal-Classification.md). A proposed correction must restore the **entire** rule, not just the transition on one side. If a rule is not given, infer it from enough consistent examples and explain any competing interpretations.

## 3. 🔎 One-feature deviations and wrong positions

Make a two-row comparison: expected versus observed. For a sequence with one bad term, inspect the transition before and after it. One corrupted figure can make both adjacent transitions look wrong; that does not automatically mean two separate errors.

For unordered options, there is no “previous” or “next”; compare a shared property instead. Do not impose a sequence merely because the options are printed in a row.

**தமிழில்:** தவறான ஒரு படம் அதன் முன்/பின் இரு இணைப்புகளையும் கெடுக்கலாம். இரண்டு இணைப்புகள் தவறாகத் தெரிந்தால் இரண்டு படங்களும் தவறு என்று உடனே கூறாதே.

### 🪜 Five worked models

#### Model 1

**Question:** Stated clockwise corner cycle begins at 1. Observed positions 1,3,7,7. Find the wrong frame and correction.

1. Expected four positions are 1,3,9,7.
2. Only frame 3 differs from the expected sequence.
3. **Answer: Frame 3; replace 7 by 9**

**Check / trap:** Changing frame 4 cannot repair the earlier wrong jump.

#### Model 2

**Question:** Rule: arrows turn 90° clockwise from up. Observed up,right,up,left. Wrong frame?

1. Expected up,right,down,left.
2. Frame 3 points up instead of down.
3. **Answer: Frame 3; it should point down**

**Check / trap:** The repeated up at frame 3 is not a new cycle under 90° turns.

#### Model 3

**Question:** Rule: add one dot each frame, starting with 1. Observed counts 1,2,4,4. Wrong frame?

1. Expected 1,2,3,4.
2. Frame 3 has one excess dot.
3. **Answer: Frame 3; reduce its count to 3**

**Check / trap:** Frame 4 is already correct when compared with the underlying rule.

#### Model 4

**Question:** Rule: alternate outline,filled starting outline. Observed outline,filled,outline,outline. Wrong frame?

1. Expected fourth fill is filled.
2. Only the last frame breaks the toggle.
3. **Answer: Frame 4; change to filled**

**Check / trap:** Do not change the outline at frame 3.

#### Model 5

**Question:** Rule: clockwise corner cycle 1→3→9→7. Observed 1,3,9,7. Which frame is wrong?

1. Every frame matches the stated rule.
2. There is no mismatching feature.
3. **Answer: None under this rule**

**Check / trap:** If the question demands one error, check for missing information rather than inventing one.

## 4. 🧩 Compound rules and multiple-error limits

A figure can be correct in one feature and wrong in another. Make columns for position, shape, count and fill. Preserve invariants while repairing the changed feature.

```text
Frame | position | fill | count
  1   |    1     |  O   |   1
  2   |    3     |  F   |   2
  3   |    9     |  O   |   3
  4   |    7     |  F   |   4
O=outline; F=filled; this is a specified combined model.
```

If two independent features are corrupt in different frames, a single replacement cannot repair both unless the question allows more changes. Report that mismatch between the data and the requested task.

**தமிழில்:** இடம் சரியாக இருந்தாலும் fill தவறாக இருக்கலாம். சரியான பண்பை மாற்றாமல் தவறான பண்பை மட்டும் திருத்து.

### 🪜 Five worked models

#### Model 6

**Question:** Clockwise positions 1,3,9,7 are correct. Fill should alternate O,F,O,F but observed O,F,F,F. Which feature is wrong where?

1. Positions all satisfy the rule.
2. Fill differs only at frame 3.
3. **Answer: Frame 3 fill: F must become O**

**Check / trap:** Do not move its marker away from 9.

#### Model 7

**Question:** Positions follow 1,3,9,7. Counts should rise 1 per frame from 1, but are 1,2,3,5. Required repair?

1. Position cycle is already valid.
2. The expected fourth count is 4, not 5.
3. **Answer: Frame 4 count becomes 4**

**Check / trap:** A correct position does not make the whole frame correct.

#### Model 8

**Question:** The rule preserves a circle while rotating it around corners. Three frames show circles; frame 2 shows a square at the correct position. Deviation?

1. Shape type is an invariant.
2. Frame 2 violates shape while preserving position.
3. **Answer: Frame 2 must use a circle**

**Check / trap:** This is not an instruction to reset its position.

#### Model 9

**Question:** Each option must be vertically symmetric in a 3×3 grid. A={1,3}, B={4,6}, C={7,8}. Which fails?

1. A and B map to themselves under vertical reflection.
2. C maps to{8,9}, not itself.
3. **Answer: C**

**Check / trap:** Having two marks is not sufficient for symmetry.

#### Model 10

**Question:** A four-frame rule requires positions 1,3,9,7 and fill O,F,O,F. Observed positions 1,9,9,7 and fill O,F,O,O. Can changing one frame fix everything?

1. Frame 2 has the wrong position. Frame 4 has the wrong fill.
2. They are different frames; repairing one leaves the other wrong.
3. **Answer: No; at least frames 2 and 4 need correction**

**Check / trap:** Do not conceal a two-error input in a claimed one-error answer.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Expected clockwise positions 2,6,8,4; observed 2,6,4,4. Wrong frame and correction?

2. Expected counts 2,4,6,8; observed 2,5,6,8. Repair?

3. Expected shapes circle,square,circle,square; observed circle,square,triangle,square. Repair?

4. Expected fill F,O,F,O; observed F,O,F,F. Repair?

5. A figure’s count is correct but orientation violates the rule. Fully correct?

6. Should an unordered option set automatically be treated as a series?

7. Expected 3×3 half-turn pair{1,2}→{8,9}; candidate{7,8}. Valid?

8. Vertical symmetry: does{2,5,8} fail?

9. Two different frames violate different required features. Can one-frame correction always fix both?

10. Every option satisfies your proposed property. Does it identify a unique deviating option?

### Answers and reasons

1. Frame 3→8.

2. Frame 2 count→4.

3. Frame 3→circle.

4. Frame 4→O.

5. No.

6. No.

7. No; one marker has the wrong location.

8. No; all marks lie on the axis.

9. No.

10. No.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Does one correct feature guarantee a correct figure?

2. Must a correction restore the full rule?

3. Can one bad series term disrupt two adjacent transitions?

4. Must you distinguish wrong position from replacement figure?

5. If the data contradict “exactly one error”, should you state that?

### Answers and reasons

1. No.

2. Yes.

3. Yes.

4. Yes; answer what was asked.

5. Yes; do not fabricate uniqueness.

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

**Coverage:** Visual-rule identification, count/fill/shape/position mismatches, wrong-term repair and ambiguous/multiple-error cases. These are original explicit-rule exercises; unseen option sets require their actual evidence, not a memorised preference for one feature.

**Next in the notes sequence:** R18 — Miscellaneous Reasoning.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Deviating Figures Quality Checklist

Confirm exact rule violations in sequence-break and visual-deviation questions:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **3-Frame Consensus Rule** | Verify the baseline pattern across at least 3 valid frames before condemning one frame as the outlier. | [ ] |
| **2** | **2-Step Continuity Check** | In an ordered sequence `1-2-3-4-5`, confirm that skipping the suspected bad frame `k` cleanly bridges `k-1` to `k+1` in 2 steps! | [ ] |
| **3** | **First/Last Frame Blame Guard** | Check Frame 2 -> 3 -> 4 -> 5 carefully before assuming Frame 1 is the deviant—sometimes Frame 1 itself breaks the rule! | [ ] |
| **4** | **Multi-Attribute Audit** | Check position, rotation, count, and shading separately—an item can sit in the right corner yet hold the wrong fill or spin. | [ ] |
| **5** | **Rotation Direction Reversal** | Catch frames where the object lands on the right edge but rotated CCW instead of CW. | [ ] |
| **6** | **Step-Length Jump Error** | Watch for 1-step progression where one frame unexpectedly jumps 2 half-sides or skips an alternation. | [ ] |
| **7** | **Count / Line Delta Consistency** | Count petals, dots, ticks, or sides numerically across every frame (`2, 3, 4, 6, 6` -> spot missing `5`). | [ ] |
| **8** | **Chirality / Mirror Exception** | Check if one frame accidentally became a mirror reflection instead of a pure in-plane rotation. | [ ] |
| **9** | **Sub-Element Independence** | Verify inner symbol rules and outer border rules independently rather than assuming they move together. | [ ] |
| **10** | **No Ambiguous Subjective Guess** | Confirm your chosen deviant figure breaks a crisp countable or directional law. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Deviating Figures to Miscellaneous & Analytical Reasoning

- **From [Chapter 25 (R26): Deviating Figures](25-R26-Deviating-Figures.md) -> [Chapter 26 (R18): Miscellaneous & Analytical Reasoning](26-R18-Miscellaneous-and-Analytical-Reasoning.md):** With the entire Non-Verbal Reasoning track (`R17–R26`) complete, Chapter 26 integrates critical analytical reasoning (cause-effect, statement-assumption, decision making, data sufficiency, matrix grids, and hybrid verbal-analytical sets) across the full syllabus.
