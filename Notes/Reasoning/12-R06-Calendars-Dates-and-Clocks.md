# R06 — 📅 Calendars, Dates & Clocks | நாட்காட்டி தேதிகள் மற்றும் கடிகாரம்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **25 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

A calendar question follows a seven-day cycle; a clock question follows continuously moving hands. Write the time interval carefully: “after 10 days” and “the tenth day including today” differ by one day.

**தமிழில்:** வாரம் ஏழு நாட்களில் மீண்டும் வருகிறது. கடிகார மணி முள் ஒரு மணி நேரம் முழுவதும் அசையாமல் நிற்பதில்லை; தொடர்ந்து நகர்கிறது.

**Vocabulary:** odd days = முழு வாரங்கள் போக மீதமுள்ள நாட்கள்; leap year = நெட்டாண்டு; elapsed = கடந்த காலம்; inclusive = இரு எல்லைகளையும் சேர்த்து; coincidence = இரண்டு முட்கள் ஒன்றாகச் சேர்தல்; gain/lose = உண்மை நேரத்தைவிட முன்னேறுதல்/பின்தங்குதல்.

All calendar calculations here use the Gregorian calendar. Months have Jan 31, Feb 28/29, Mar 31, Apr 30, May 31, Jun 30, Jul 31, Aug 31, Sep 30, Oct 31, Nov 30, Dec 31 days. A **day** has 24 hours; an ordinary analogue clock repeats its dial in 12 hours.

### 1.1 Master Architecture Flowchart — Odd-Day Modulo & Clock-Angle System

```text
+--------------------------------------------------------------------------+
| TRACK A: CALENDAR ODD-DAY ENGINE (MOD 7)                                 |
|   |- Normal Year = 365d -> 1 odd day | Leap Year = 366d -> 2 odd days    |
|   |- Century Rules: 100y=5, 200y=3, 300y=1, 400y=0 (divisible by 400!)   |
|   |- Day Code: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat           |
|   |- Same Calendar Repeat: +6 (leap+1), +11 (leap+2/+3), +28 (leap year) |
+--------------------------------------------------------------------------+
| TRACK B: CLOCK ANGLE, COINCIDENCE & FAULTY CLOCK ENGINE                  |
|   |- Minute Hand = 6 deg/min | Hour Hand = 0.5 deg/min | Rel = 5.5 deg/m |
|   |- Reflex/Acute Angle = |30H - 5.5M| (use 360 - theta if > 180 or refl |
|   |- Coincide (0 deg): 11x/12h | Opposite (180): 11x/12h | Right (90): 2 |
|   |- Mirror Clock: 11:60 - Time (or 23:60 if hour is 11/12/24h)          |
|   |- Exact Target Time (theta): M = (2/11) * (30H +/- theta)             |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** identify the calendar/clock convention → mark the start and excluded/included endpoints → convert units → apply a derived rule → check a nearby easy case. Do not use a memorised year/month code without its matching convention.

No current-affairs GK is needed. Learn month lengths and the Gregorian leap rule. The [US Naval Observatory leap-year explanation](https://aa.usno.navy.mil/faq/leap_years) confirms: divisible by 4, except century years unless divisible by 400. Thus 1900 is ordinary and 2000 is leap. Date examples below are original exercises, not PYQs.

## 3. 🗓️ Leap years and odd days

A common year has 365=52×7+1 days; a leap year 366=52×7+2. Remainders after division by 7 are called odd days. A 400-year Gregorian block has 97 leap years, hence 146,097 days, exactly 20,871 weeks.

Count leap years from year a through b inclusive by L(b)−L(a−1), where L(y)=floor(y/4)−floor(y/100)+floor(y/400). Floor means take the greatest integer not exceeding the value. For a date-to-date interval, count the February 29 actually crossed; the year’s label alone is not enough.

**தமிழில்:** 100-ஆல் வகுபட்டால் 400-ஆலும் வகுபடுகிறதா என்று பாருங்கள். தேதிகளுக்கு இடையில் பிப்ரவரி 29 கடந்ததா என்பதே நாள் இடைவெளிக்கான முக்கியச் சோதனை.

### 🪜 Five worked models

#### Model 1

**Question:** Is 2024 a leap year?

1. 2024 is divisible by 4 and not by 100.
2. The ordinary divisible-by-4 rule therefore applies.
3. **Answer: Yes; 366 days**

**Check / trap:** Divisibility by 4 is enough only after checking the century exception.

#### Model 2

**Question:** Is 1900 a leap year?

1. 1900 is divisible by 100.
2. It is not divisible by 400.
3. **Answer: No; 365 days**

**Check / trap:** Do not stop at 1900÷4.

#### Model 3

**Question:** Is 2000 a leap year?

1. 2000 is a century year.
2. 2000÷400=5 exactly.
3. **Answer: Yes**

**Check / trap:** Century years are not all ordinary.

#### Model 4

**Question:** How many leap years are there from 2020 through 2024 inclusive?

1. List the divisible-by-4 candidates: 2020 and 2024.
2. Neither is a century exception.
3. **Answer: 2**

**Check / trap:** Both endpoints are included.

#### Model 5

**Question:** How many odd days are in 3 common years and 2 leap years?

1. Each common year adds 1 remainder day, each leap year 2.
2. Total remainder contribution=3+4=7; 7 mod 7=0.
3. **Answer: 0 odd days**

**Check / trap:** The unreduced sum 7 means a full week, not a new weekday shift.

## 4. 📆 Weekdays, intervals and endpoint counting

Weekday after d days = starting weekday shifted by d mod 7. For backwards questions subtract the shift. If both dates are counted, inclusive day count = elapsed difference+1. Counting dates is different from counting completed 24-hour intervals.

For a full unknown date, count days from a verified anchor: days before year y = 365(y−1)+L(y−1), then completed months and day−1. Map the total modulo 7 using the anchor’s weekday. Do not invent an anchor.

**தமிழில்:** ‘இன்று முதல் பத்தாவது நாள்’ என்றால் இன்று நாள் 1; ஒன்பது நாட்கள் முன்னேறு. ‘பத்து நாட்கள் கழித்து’ என்றால் பத்து நாட்கள் முன்னேறு.

### 🪜 Five worked models

#### Model 6

**Question:** Today is Monday. What day is 10 days later?

1. 10=7+3, so advance 3 weekdays.
2. Monday → Tuesday → Wednesday → Thursday.
3. **Answer: Thursday**

**Check / trap:** The starting day is not counted as a completed elapsed day.

#### Model 7

**Question:** Today is Friday. What day was 9 days ago?

1. 9 mod 7=2; move backwards 2.
2. Friday → Thursday → Wednesday.
3. **Answer: Wednesday**

**Check / trap:** Do not move forward for “ago”.

#### Model 8

**Question:** Today is Monday and counted as day 1. What weekday is day 10?

1. Day 10 is 9 elapsed days later.
2. 9 mod 7=2; Monday+2.
3. **Answer: Wednesday**

**Check / trap:** This differs from “10 days later”.

#### Model 9

**Question:** How many elapsed days from 28 February 2024 to 1 March 2024?

1. 2024 is leap: the dates crossed are Feb 29 and Mar 1.
2. Two successive midnight-to-midnight steps are needed.
3. **Answer: 2 days**

**Check / trap:** Counting both start and finish dates would give 3 calendar dates.

#### Model 10

**Question:** If 1 March 2023 was Wednesday, what weekday was 1 March 2024?

1. This interval includes 29 February 2024 and lasts 366 days.
2. 366 mod 7=2; Wednesday+2.
3. **Answer: Friday**

**Check / trap:** A date before February 29 could have a different one-year shift.

## 5. 🕰️ Angles between clock hands

The minute hand moves 360°/60=6° per minute. The hour hand moves 360°/12=30° per hour, or 0.5° per minute. At H:M, use H modulo 12: hour angle=30H+0.5M; minute angle=6M. Their absolute difference is d=|30H−5.5M|. Smaller angle=min(d,360−d).

Angles are measured clockwise from 12. These formulas assume a normal continuously moving clock. A stopped or explicitly unusual clock requires its own rule.

**தமிழில்:** 3:30-இல் மணி முள் 3-க்கும் 4-க்கும் நடுவில் இருக்கும். அதை 3-இல் வைத்தே கணக்கிடுவது தவறு.

### 🪜 Five worked models

#### Model 11

**Question:** Smaller angle at 3:00?

1. Hour angle=30×3=90°; minute angle=0°.
2. Absolute difference=90°.
3. **Answer: 90°**

**Check / trap:** Both hand positions are exact at the hour.

#### Model 12

**Question:** Smaller angle at 3:30?

1. Hour=90+15=105°; minute=180°.
2. Difference=75°.
3. **Answer: 75°**

**Check / trap:** 90° assumes the hour hand never moved.

#### Model 13

**Question:** Smaller angle at 2:20?

1. Hour=60+10=70°; minute=120°.
2. Difference=50°.
3. **Answer: 50°**

**Check / trap:** Include the hour hand’s 10° movement.

#### Model 14

**Question:** Smaller angle at 8:45?

1. Hour=240+22.5=262.5°; minute=270°.
2. Difference=7.5°.
3. **Answer: 7.5°**

**Check / trap:** The hands are close, but not exactly coincident.

#### Model 15

**Question:** Smaller angle at 12:15?

1. Use H=0: hour=7.5°, minute=90°.
2. Difference=82.5°.
3. **Answer: 82.5°**

**Check / trap:** Treat 12 as 0 on the circular angle scale.

## 6. 🔁 Coincidence, opposite hands and right angles

The minute hand gains on the hour hand at 6−0.5=5.5° per minute. Consecutive overlaps are therefore 360/5.5=720/11 minutes apart. Solve angle equations and retain only solutions in the requested interval: 0≤M<60 for one specified hour.

For smaller right angles, raw differences may be 90° **or 270°**. For opposite hands use 180°. For coincidence, hand angles agree modulo 360°. A raw |30H−5.5M|=0 equation may need a 360° wrap near the end of a cycle.

**தமிழில்:** சூத்திரத்தில் வரும் எல்லா நேரங்களும் கேட்கப்பட்ட மணி இடைவெளிக்குள் உள்ளதா என்று சரிபார். தொடக்கத்தையும் முடிவையும் இருமுறை எண்ணாதே.

### 🪜 Five worked models

#### Model 16

**Question:** How long between consecutive overlaps?

1. Relative gain needed=360°.
2. Time=360÷5.5=720/11 minutes.
3. **Answer: 65 5/11 minutes**

**Check / trap:** This is not exactly 65 minutes.

#### Model 17

**Question:** When do the hands first overlap after 2:00 and before 3:00?

1. At 2:00 the hour hand is 60° ahead.
2. M=60÷5.5=120/11 minutes.
3. **Answer: 2:10 10/11 minutes**

**Check / trap:** 120/11 lies between 0 and 60; substitute 60−5.5M=0.

#### Model 18

**Question:** When are the hands opposite between 3:00 and 4:00?

1. Solve |90−5.5M|=180.
2. The valid solution is 5.5M=270; M=540/11.
3. **Answer: 3:49 1/11 minutes**

**Check / trap:** The other algebraic solution is negative and outside the interval.

#### Model 19

**Question:** When are the hands perpendicular between 5:00 and 6:00?

1. Solve |150−5.5M|=90; raw 270° is not reached in this interval.
2. M=60/5.5 or 240/5.5.
3. **Answer: 5:10 10/11 and 5:43 7/11 minutes**

**Check / trap:** Both solutions lie in the hour; do not keep only the first.

#### Model 20

**Question:** How many overlaps occur in [12:00 noon, 12:00 midnight), including the start but excluding the end?

1. Overlaps are spaced 720/11 minutes apart.
2. Times k×720/11 for k=0 through 10 lie in the half-open interval.
3. **Answer: 11 overlaps**

**Check / trap:** Including both noon and midnight would count 12 instants; endpoints matter.

## 7. ⏱️ Fast, slow and stopped clocks

First read the rate’s denominator. “Gains 2 minutes per real hour” means 60 real minutes produce 62 displayed minutes. After t real minutes, displayed elapsed time=(62/60)t. Reverse the ratio when displayed elapsed time is given.

For a stopped 12-hour clock, the displayed time matches the real dial twice per 24 hours; that statement does not apply to every faulty moving clock. To appear correct again, a steadily fast/slow 12-hour dial must accumulate 720 minutes of error.

**தமிழில்:** உண்மை நேரம் கொடுத்துள்ளதா அல்லது கடிகாரம் காட்டிய நேரமா என்று முதலில் பாருங்கள். வேக விகிதத்தை தவறாகத் திருப்பிப் பயன்படுத்தாதே.

### 🪜 Five worked models

#### Model 21

**Question:** A clock gains 2 min per real hour. Correct at 08:00. What does it show at real 11:00?

1. Three real hours pass; gain=3×2=6 min.
2. Add the gain to 11:00.
3. **Answer: 11:06**

**Check / trap:** The rate is per real hour, explicitly stated.

#### Model 22

**Question:** A clock loses 3 min per real hour. Correct at 10:00. Display at real 14:00?

1. Four real hours pass; loss=12 min.
2. Subtract 12 min from 14:00.
3. **Answer: 13:48**

**Check / trap:** A slow clock shows an earlier time.

#### Model 23

**Question:** A clock gains 5 min per real hour. It displays 130 elapsed minutes since setting. Real elapsed time?

1. 65 displayed minutes correspond to 60 real minutes.
2. 130×60/65=120.
3. **Answer: 120 real minutes**

**Check / trap:** Do not subtract a guessed 10 minutes without deriving the rate.

#### Model 24

**Question:** A 12-hour dial clock gains 10 min per real hour. After setting correctly, when next will its hands show the correct dial time?

1. It must gain one full 720-minute dial cycle.
2. 720÷10=72 real hours.
3. **Answer: 72 hours**

**Check / trap:** A 24-hour display would require a 1,440-minute error instead.

#### Model 25

**Question:** A stopped 12-hour clock reads 04:20. How often does its dial agree with real time in a 24-hour period?

1. Real time reaches 04:20 and 16:20.
2. The stopped hands match at those two instants.
3. **Answer: Twice**

**Check / trap:** This is a stopped-clock result, not a general rule for fast/slow clocks.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Is 2100 leap?

2. Is 2400 leap?

3. Tuesday plus 17 elapsed days?

4. Sunday minus 8 days?

5. Elapsed days from Feb 28 to Mar 1 in 2023?

6. Smaller angle at 6:00?

7. Smaller angle at 1:30?

8. Smaller angle at 9:00?

9. A clock loses 4 min per real hour. Total loss in 5 hours?

10. A clock gains 1 min per real hour. Real elapsed time for 122 displayed minutes?

### Answers and reasons

1. No; divisible by 100 but not 400.

2. Yes; divisible by 400.

3. Friday; shift 3.

4. Saturday; shift back 1.

5. 1; 2023 has no Feb 29.

6. 180°.

7. 135°; hour 45°, minute 180°.

8. 90°; raw 270°, smaller 90°.

9. 20 minutes.

10. 120 minutes; 122×60/61.

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Days in a common year?

2. Days in February 2024?

3. Friday plus 7 days?

4. Minute hand speed per minute?

5. Hour hand speed per minute?

### Answers and reasons

1. 365.

2. 29.

3. Friday.

4. 6°.

5. 0.5°.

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

**Verification scope:** Gregorian leap rules are externally referenced; date intervals and weekdays are checked against calendar arithmetic. Clock results follow the stated uniform speeds. Non-Gregorian calendars, clock mirror displays and unusual mechanisms require their own explicit conventions.

**Next in the notes sequence:** R16 — Logical Venn Diagrams.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Calendars & Clocks Quality Checklist

Eliminate leap-century, odd-day, and clock-hand calculation errors with these 10 checks:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Century Leap Year Test** | Century years (`1700, 1800, 1900`) are leap ONLY if divisible by 400 (`1600, 2000` = yes; `1900` = no). | [ ] |
| **2** | **Feb-29 Crossing Audit** | When jumping between years, add the extra odd day ONLY if the interval actually passes through February 29. | [ ] |
| **3** | **Past vs. Future Direction** | Subtract odd days when moving backward in time and add odd days when moving forward. | [ ] |
| **4** | **Century Odd Days Anchor** | Recall `100 -> 5, 200 -> 3, 300 -> 1, 400 -> 0`; never count a non-leap century like 1900 as 25 leap years (only 24). | [ ] |
| **5** | **Year Calendar Repetition** | Remember +6 / +11 / +28 repeat shortcuts break across non-leap century boundaries like 1897 -> 1903. | [ ] |
| **6** | **Clock Angle Formula** | Compute $\theta = |30H - \frac{11}{2}M|$; return $360^\circ - \theta$ when the acute angle is asked and $\theta > 180^\circ$ (or vice versa for reflex). | [ ] |
| **7** | **Coincidence / 90-Deg Count Trap** | Hands coincide 11 times in 12h (22 in 24h) and form 90 degrees 22 times in 12h (44 in 24h), NOT 12/24. | [ ] |
| **8** | **Target Angle Equation** | Use $M = \frac{2}{11}(30H \pm \theta)$, discarding negative results or $M \ge 60$ outside the given hour. | [ ] |
| **9** | **Mirror Image Time Subtraction** | Subtract regular time from `11:60` (use `23:60` for `12:xx` or `00:xx`, or treat `12` as `0`). | [ ] |
| **10** | **Fast/Slow Clock Ratio** | Scale elapsed true time vs. faulty-clock gain/loss per hour proportionally—do not evaluate on total face reading alone. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Calendars & Clocks to Logical Venn Diagrams

- **From [Chapter 12 (R06): Calendars & Clocks](12-R06-Calendars-Dates-and-Clocks.md) -> [Chapter 13 (R16): Logical Venn Diagrams](13-R16-Logical-Venn-Diagrams.md):** Moving from cyclic numerical logic into pure set relationships, Chapter 13 trains you to map overlapping, nested, and disjoint categories cleanly—the exact visual foundation required for Syllogisms.
