# R17 — 🔺 Figure Counting | வடிவங்களை எண்ணுதல்

> **Reasoning · English + Tamil · Updated: 5 December 2026**  
> **15 original worked models · 10 independent questions · 5 checkpoint questions**

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [RF1](00-RF1-Letters-and-Numbers.md), [RF2](00-RF2-Instructions-and-Relationships.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md).

**Source boundary:** No chapter-specific source PDF was supplied for this lesson. Examples and practice are original teaching material, not verified PYQs. The scope follows your local checklist; no exam frequency, guaranteed marks or future notification claims are made.

## 1. 🌱 Start here

Count every complete figure of the requested kind, including larger composite figures made from smaller regions. Do not count the same boundary twice just because you saw it in a different order.

**தமிழில்:** சிறிய பகுதிகளை மட்டும் எண்ணாதே; அவற்றை இணைத்து வரும் பெரிய வடிவங்களையும் எண்ணு. ஒவ்வொரு வடிவத்திற்கும் தனி எல்லை அல்லது மூலைத் தொகுப்பு வைத்து மறுமுறை எண்ணுவதைத் தடு.

**Terms:** composite = பல பகுதிகள் சேர்ந்த; collinear = ஒரே நேர்கோட்டில்; vertex = மூலை; diagonal = எதிர்மூலைகளை இணைக்கும் கோடு; axis-aligned = grid-இன் கிடை/செங்குத்து திசையிலான; rotated = சுழற்றப்பட்ட.

Triangles need three non-collinear vertices and three complete straight sides. Rectangles need four right angles; squares also need equal side lengths. A tilted square is still a square. Drawn crossings can be vertices when the relevant line segments actually exist.

### 1.1 Master Architecture Flowchart — Structured Grid & Polygon Counting Engine

```text
+--------------------------------------------------------------------------+
| STEP 1: MATCH SUB-STRUCTURE TO STANDARD FORMULA                          |
|   |- Partitioned Triangle (n bases) -> n*(n+1)/2  (x Horizontal Floors)  |
|   |- Square w/ Both Diagonals (k parts) -> 2 * k triangles               |
|   |- Joined Diagonal Squares -> Add junction overlap triangles (+2/join) |
+--------------------------------------------------------------------------+
| STEP 2: SEPARATE SQUARES vs. RECTANGLES ON m x n GRIDS                   |
|   |- Squares (m = n)  : sum of i^2 from 1 to n (1, 5, 14, 30, 55...)     |
|   |- Squares (m != n) : m*n + (m-1)*(n-1) + ... until factor = 1         |
|   |- All Rectangles   : [m*(m+1)/2] * [n*(n+1)/2] (INCLUDES squares!)    |
|   |- ONLY Rectangles  : Total Rectangles - Total Squares                 |
+--------------------------------------------------------------------------+
| STEP 3: DECOMPOSE COMPOSITE FIGURES BY LAYER + BOUNDARY                  |
|   |- Never count randomly: Count Single Units -> 2-Unit -> 3-Unit -> Who |
|   |- Straight Lines: Count Horizontal + Vertical + Slanting separately   |
+--------------------------------------------------------------------------+
```

---
## 2. 🎯 Answer-finding priority and supporting knowledge

**Priority:** identify the figure definition → mark all usable vertices/lines → group by size or orientation → count each unique boundary once → check missing/broken sides → sum disjoint counting groups. Tiny drawn cells do not necessarily equal the number of figures.

No GK is needed. Know basic geometry and “choose two”: among k lines/points, unordered pairs=k(k−1)/2. Apply a formula only after checking its diagram conditions. All grids below have equal square cells and all displayed edges are present unless specified otherwise.

## 3. 🔺 Triangles: common apex and crossing diagonals

When k distinct rays run from one apex to a straight base, every pair of rays makes one triangle with that base: k(k−1)/2. If h complete, parallel crossbars each cut all the rays, each can serve as a base, giving h×k(k−1)/2. This is **not** a universal triangle formula: extra diagonals, incomplete crossbars or other intersections need separate enumeration.

```text
      A
     /|\
    / | \
   B--D--C
```

Here the rays are AB, AD, AC; the three triangles are ABD, ADC, ABC. A side may contain an extra marked point without breaking the side.

**தமிழில்:** ஒரே உச்சியிலிருந்து வரும் இரண்டு rays-ஐத் தேர்ந்தெடுத்து ஒரு முழு base-உடன் இணை. அடிப்பகுதி கிடைக்காத ஜோடியை எண்ணாதே.

### 🪜 Five worked models

#### Model 1

**Question:** One complete triangle with no internal lines: how many triangles?

1. Its three boundary segments make one closed triangle.
2. There are no extra vertices or internal sides for more.
3. **Answer: 1**

**Check / trap:** Do not count an open angle as a triangle.

#### Model 2

**Question:** For the A-B-D-C diagram above, count triangles.

1. Choose two of three apex rays.
2. Pairs AB/AD, AD/AC, AB/AC give ABD, ADC, ABC.
3. **Answer: 3**

**Check / trap:** The large ABC must be included.

#### Model 3

**Question:** Four apex rays meet one straight base; no other lines. Triangle count?

1. Every ray pair produces one complete triangle.
2. 4×3÷2=6.
3. **Answer: 6**

**Check / trap:** Count pairs, not just the three smallest strips.

#### Model 4

**Question:** Four apex rays are cut by two full parallel crossbars below the apex, with no extra lines. Count triangles.

1. Each crossbar supports 6 ray-pair triangles.
2. The bases lie on different levels, so these are distinct:2×6.
3. **Answer: 12**

**Check / trap:** No inverted triangles arise from only concurrent rays and parallel crossbars.

#### Model 5

**Question:** A square ABCD has both diagonals AC and BD, meeting at O. Count triangles.

1. Four small ones use O and an adjacent pair of corners.
2. Four larger ones use any three square corners; their diagonal side is drawn.
3. **Answer: 8**

**Check / trap:** Opposite corners with O are collinear, so they do not form triangles.

## 4. ▦ Complete rectangular grids: squares and rectangles

For an m-row, n-column grid of cells, there are m+1 horizontal lines and n+1 vertical lines. Pick two of each to define an axis-aligned rectangle: m(m+1)n(n+1)/4. This count includes squares.

Squares of side k cells: (m−k+1)(n−k+1), for k=1…min(m,n). Add these counts. For an n×n grid, square total=1²+2²+…+n²=n(n+1)(2n+1)/6. To count non-square rectangles, subtract square total from all rectangles.

```text
+--+--+
|  |  |
+--+--+
|  |  |
+--+--+
2 rows × 2 columns: 4 unit squares and 1 large square.
```

**தமிழில்:** rows/columns என்பது செல்களின் எண்ணிக்கை; grid lines அதைவிட ஒன்று அதிகம். Rectangle எண்ணிக்கையில் squares-மும் உள்ளன.

### 🪜 Five worked models

#### Model 6

**Question:** How many squares in a complete 2×2 grid?

1. Unit squares=4; side 2 square=1.
2. 4+1=5.
3. **Answer: 5**

**Check / trap:** Counting only cells misses the outer square.

#### Model 7

**Question:** How many rectangles in a complete 2×2 grid?

1. There are 3 horizontal and 3 vertical grid lines.
2. Choose pairs:3×3=9.
3. **Answer: 9 including squares**

**Check / trap:** Only non-square rectangles would be 9−5=4.

#### Model 8

**Question:** Count squares in a complete 3×3 grid.

1. Side 1:9; side 2:4; side 3:1.
2. 9+4+1=14.
3. **Answer: 14**

**Check / trap:** A2×2 square can start at four different positions.

#### Model 9

**Question:** Count squares and rectangles in a 2-row,3-column grid.

1. Squares=2×3+1×2=8.
2. Rectangles=choose(3,2)×choose(4,2)=3×6=18.
3. **Answer: 8 squares;18 rectangles**

**Check / trap:** There is no side 3 square because only 2 rows exist.

#### Model 10

**Question:** How many non-square rectangles in a complete 4×4 grid?

1. All rectangles=choose(5,2)²=100; squares=16+9+4+1=30.
2. Subtract squares once.
3. **Answer: 70**

**Check / trap:** The request excludes squares; the 100 formula alone is not the answer.

## 5. 🔍 Irregular figures, segments and orientation checks

Use enumeration when the full-grid assumptions fail. A boundary can pass across intermediate vertices, but it cannot jump over a missing side. Count a geometric line segment by its two endpoints; interior marked points create additional segments, not breaks.

For a rotated square, check equal sides and right angles. A sloping quadrilateral is not automatically a square. Maintain separate lists for horizontal/vertical and tilted figures so none are missed or duplicated.

**தமிழில்:** முழு grid இல்லாதபோது formula-வை அப்படியே பயன்படுத்தாதே. ஒவ்வொரு boundary-யும் முழுமையாக உள்ளதா என்று பார்க்கவும்.

### 🪜 Five worked models

#### Model 11

**Question:** Four distinct collinear points A,B,C,D lie on one fully drawn segment AD. How many segments have marked endpoints?

1. A segment is defined by an unordered pair of points.
2. Pairs AB,AC,AD,BC,BD,CD.
3. **Answer: 6**

**Check / trap:** Do not count BA again as a new segment.

#### Model 12

**Question:** Three full horizontal lines cross four full vertical lines. How many rectangles?

1. Choose 2 of 3 horizontals and 2 of 4 verticals.
2. 3×6=18.
3. **Answer: 18**

**Check / trap:** These are line counts, not cell counts.

#### Model 13

**Question:** Three sides of a rectangle are drawn; the entire fourth side is absent. How many complete rectangles does that outline contain?

1. A rectangle needs four complete sides.
2. The missing side cannot be supplied mentally.
3. **Answer: 0**

**Check / trap:** An implied shape is not a drawn complete figure.

#### Model 14

**Question:** Three unit squares form an L: cells at (row 1,col 1),(row 1,col 2),(row 2,col 1), with all their boundary edges. Count squares and rectangles.

1. Squares are the three unit cells; the outer 2×2 square is incomplete.
2. Rectangles: those 3 plus the top 1×2 and the left 2×1.
3. **Answer: 3 squares;5 rectangles**

**Check / trap:** The absent bottom-right cell also removes part of the outer boundary.

#### Model 15

**Question:** Join (0,1),(1,0),(0,−1),(−1,0) in that order. Is this a square?

1. Each side has squared length 1²+1²=2.
2. Adjacent edge vectors have dot product 0, so angles are 90°.
3. **Answer: Yes; a rotated square**

**Check / trap:** Being tilted does not exclude a shape from the square count.

## ✍️ Independent practice

Attempt these without the worked solutions. Every question uses only its own conditions. These are original questions, not verified PYQs.

1. Three apex rays and one full straight base: triangles?

2. Five apex rays and one full base: triangles?

3. Three apex rays cut by three full parallel crossbars: triangles?

4. Square with one diagonal only: triangles?

5. Square with both diagonals: triangles?

6. Complete 1×3 cell grid: squares?

7. Complete 1×3 cell grid: rectangles?

8. Complete 3×3 grid: rectangles?

9. Complete 3×3 grid: non-square rectangles?

10. Five collinear marked points on a complete segment: endpoint-defined segments?

### Answers and reasons

1. 3;choose(3,2).

2. 10.

3. 9;3 bases×3 ray pairs.

4. 2; the diagonal splits it into two.

5. 8.

6. 3 unit squares.

7. 6; choose 2 of 4 vertical lines.

8. 36;choose(4,2)².

9. 22;36−14.

10. 10;choose(5,2).

## 🎯 Checkpoint

Try this as a separate easy set; record help used.

1. Must a counted triangle have three complete sides?

2. Do three collinear points form a triangle?

3. Squares in 2×2 grid?

4. Are squares included among rectangles?

5. Can grid formulas be used unchanged with missing boundary lines?

### Answers and reasons

1. Yes.

2. No.

3. 5.

4. Yes, unless the question explicitly excludes them.

5. No; enumerate the valid boundaries.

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

**Coverage:** Simple and composite triangles, grid squares/rectangles, line segments and rotated/missing-edge cases. General star diagrams and densely intersecting figures require vertex-by-vertex checks; the apex formula is deliberately limited to its stated construction.

**Next in the notes sequence:** R19 — Non-verbal Series.

**Reference trail:** Local checklist and [beginner template](../Templates/Notes-Template-Prompt.md), with chapter-specific references where shown. Generated practice has no verified PYQ provenance.

---

## 🎯 10-Point Master Figure Counting Quality Checklist

Ensure zero missed composite shapes and zero double-counts using these 10 steps:

| # | Checkpoint Rule | What to Verify Before Locking Answer | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Base-Sum Triangle Formula** | Count base segments $n$ from one apex and compute $\frac{n(n+1)}{2}$; multiply by horizontal cut lines if sliced across. | [ ] |
| **2** | **Double-Diagonal Square Shortcut** | For a box cut with diagonals into $k$ small wedges from the center, triangles $= 2k$ (e.g., 4 parts $\to 8$, 8 parts $\to 16$). | [ ] |
| **3** | **Adjacent Box Junctions** | Whenever two `8-triangle` diagonal squares join side-by-side, inspect the shared seam for `+2` hidden bridging triangles. | [ ] |
| **4** | **Embedded Triangle (2-Layer)** | Each triangle nested inside another touching all 3 sides adds `+4` triangles (total $= 1 + 4k$). | [ ] |
| **5** | **Star Shapes Distinction** | 5-pointed star (pentagram) has **10** triangles; 6-pointed star (2 overlapping triangles) has **8** triangles. | [ ] |
| **6** | **All Rectangles vs. Only Rectangles** | Check wording carefully: "How many rectangles?" normally includes squares; "only rectangles / not squares" subtracts squares. | [ ] |
| **7** | **Symmetric Grid Totals** | Memorize $2\times 2 \to 5$ sq / $9$ rect, $3\times 3 \to 14$ sq / $36$ rect, $4\times 4 \to 30$ sq / $100$ rect. | [ ] |
| **8** | **Straight Line Minimality** | Count **minimum** straight lines needed to draw the figure by grouping collinear segments (H + V + Slant), not broken segments. | [ ] |
| **9** | **Unit-Size Exhaustive Sweep** | For irregular shapes, label basic atomic regions (`a, b, c...`) and enumerate valid 1-letter, 2-letter, 3-letter combinations. | [ ] |
| **10** | **Highest Option Trap Guard** | Do NOT blindly guess the largest option; verify junction overlaps systematically before rejecting smaller counts. | [ ] |

---

## 🌉 Curriculum Forward Bridge — Figure Counting to Non-Verbal Series

- **From [Chapter 17 (R17): Figure Counting](17-R17-Figure-Counting.md) -> [Chapter 18 (R19): Non-Verbal Series](18-R19-Non-Verbal-Series.md):** Accurate visual decomposition of lines, polygons, and corners leads directly into the **Non-Verbal Reasoning Track (`R19–R26`)**, starting with tracking frame-by-frame element movement, rotation, and shape evolution.
