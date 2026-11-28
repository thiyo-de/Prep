# R09 — 🔤 Word Formation | சொல் உருவாக்கம்

> **Subject:** Reasoning · **Language:** English + Tamil  
> **Coverage:** Building words, letter-frequency limits, selected positions, meaningful words, jumbling and order restrictions  
> **Practice:** 20 original worked models + 15 fresh checkpoint questions  
> **Updated:** 12 November 2026

Use with the [Reasoning checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md) and [master plan](../../Plan/FINAL-PLAN-NOV2026-MAY2027.md). Prerequisites: [RF1 — Letters and Numbers](00-RF1-Letters-and-Numbers.md) and [RF2 — Instructions and Relationships](00-RF2-Instructions-and-Relationships.md).

**Where this fits:** This is the next note after [R08 — Coding-Decoding](05-R08-Coding-Decoding.md). Dictionary order and arranging events belong to **R14**, the next chapter in the plan; here we focus on making and checking words.

**Source boundary:** No chapter PDF was supplied for R09. These are original lessons and practice questions aligned with your checklist, not a transcription or a claimed official PYQ collection. No exam/year/shift has been invented.

## 1. 🧭 Start here | முதலில் புரிந்துகொள்

Imagine that each printed letter is a separate tile. **CART** gives you four tiles: **C, A, R, T**. You can use C, A and T to make **CAT** if rearrangement or suitable selection is allowed. You cannot make **CATTLE** without extra tiles.

**Word formation** in this Reasoning chapter means checking whether a word can be built under the given letter rules. It is different from the English grammar topic of forming words with prefixes and suffixes.

| Learning stage | Sections | What you should be able to do |
|---|---|---|
| Understand the instruction | 2–3 | Identify what may change and what must stay fixed. |
| Check letters and positions | 4–5 | Count repeated letters and select exactly the requested positions. |
| Check meaning and order | 6–7 | Rearrange accurately and distinguish order from adjacency. |
| Apply under exam conditions | 8–11 | Eliminate invalid choices, explain ambiguity and solve fresh questions. |

> **தமிழில்:** ஒவ்வொரு எழுத்தையும் ஒரு தனி அட்டையாக நினைத்துக்கொள். கொடுக்கப்பட்ட அட்டைகளை மட்டுமே பயன்படுத்த வேண்டும். ஆனால் எல்லா அட்டைகளையும் பயன்படுத்த வேண்டுமா, வரிசையை மாற்றலாமா என்பதை கேள்விதான் முடிவு செய்கிறது.

### 1.1 Master Architecture Flowchart — Word Formation Decision Matrix

```text
═══════════════════════════════════════════════════════════════════════════════
               R09: WORD FORMATION & CONSTRAINT ENGINE
═══════════════════════════════════════════════════════════════════════════════

                ┌────────────────────────────────────────────┐
                │ STEP 1: DECODE THE EXACT TASK INSTRUCTION  │
                │ • CAN vs CANNOT be formed (Positive/Except)│
                │ • Target: Word / Count / Position / Code X │
                └─────────────────────┬──────────────────────┘
                                      │
          ┌───────────────────────────┴───────────────────────────┐
          ▼                                                       ▼
┌───────────────────────────────┐               ┌───────────────────────────────┐
│   LETTER POOL & FREQUENCY     │               │   POSITION & ORDER CONSTRAINTS│
├───────────────────────────────┤               ├───────────────────────────────┤
│ 1. Full source OR selected    │               │ 1. Right-end conversion:      │
│    positions only?            │               │    kth from right = n - k + 1 │
│ 2. Occurrence pool check:     │               │ 2. Rearrangement freedom:     │
│    Count each tile (BALLOON   │               │    • Free scramble / Anagram  │
│    has L×2, O×2)              │               │    • Retain original order    │
│ 3. Check extra restriction:   │               │    • Consecutive block only   │
│    "No alphabet letter twice" │               │ 3. Fixed first/last letters   │
└───────────────┬───────────────┘               └───────────────┬───────────────┘
                │                                               │
                └───────────────────────┬───────────────────────┘
                                        ▼
                ┌────────────────────────────────────────────┐
                │ STEP 3: VOCABULARY, SPELLING & UNIQUENESS  │
                │ • Verify standard dictionary spelling      │
                │ • Reject proper nouns/abbreviations if     │
                │   excluded by question context             │
                │ • Check ALL candidates: 0 words / >1 word  │
                │   may trigger special code (e.g., X or Y)  │
                └────────────────────────────────────────────┘
═══════════════════════════════════════════════════════════════════════════════
```

---

## 2. 📘 The words in the instruction | கேள்வியின் சொற்கள்

| Term | Tamil meaning | What it tells you |
|---|---|---|
| Source word | மூலச்சொல் | The word supplying the available letters. |
| Target word | உருவாக்க வேண்டிய சொல் | The candidate you are trying to build. |
| Frequency | ஒரு எழுத்து வரும் எண்ணிக்கை | How many copies of that letter exist. |
| Occurrence | ஒரு குறிப்பிட்ட இடத்தில் வரும் எழுத்து | Each printed copy is a separate occurrence. |
| Rearrange / jumble | வரிசையை மாற்றி அமை | Move the available letters into a new order. |
| Anagram | அதே எழுத்துகளின் மாற்று வரிசைச் சொல் | Uses exactly the same letter counts in a different arrangement. |
| Meaningful | பொருளுள்ள | A recognised word within the question's vocabulary rules. |
| Consecutive / adjacent | அடுத்தடுத்த | No gaps between selected positions. |
| Retain order | அசல் வரிசையைப் பேண் | Keep selected letters in their original left-to-right order. |
| Cannot / except | முடியாத / தவிர | Find the option that fails, not one that succeeds. |

### 2.1 Four questions to ask before solving

1. **Which letters are available?** The whole source word or only selected positions?
2. **How many must be used?** Some letters, a specified number, or all letters exactly once?
3. **May the order change?** Free rearrangement, original order, or consecutive letters only?
4. **What must I report?** A word, the number of words, a letter position, or a special answer such as X?

**Usual reading:** “Using the letters of WORD” normally permits selecting and rearranging letters, without using more copies than the source contains. An explicit instruction overrides that usual reading. Never assume that an instruction permits adding, changing or endlessly repeating letters.

**Capital letters:** CAT and cat have the same spelling for these exercises. A specialised case-sensitive rule would need to be stated.

### 2.2 “Once” needs careful reading

**BALLOON** contains **B×1, A×1, L×2, O×2, N×1**. Using each supplied occurrence at most once permits **BALL**: its two Ls use the two different L tiles.

If the question instead explicitly says **“do not repeat any letter of the alphabet”**, BALL fails because the letter L repeats. These are different restrictions. If “no repetition” is unclear, check the complete wording and examples rather than silently choosing a convenient meaning.

> **⚠️ Exam trap:** “The source has the letter O” does not tell you whether it has enough O tiles for BOOK. Presence and frequency are different checks.

## 3. 🧠 Answer-finding priority | விடை காணும் முன்னுரிமை

This chapter usually does not require discovering a hidden mathematical pattern. You must satisfy the stated constraints. **A familiar-looking word does not override a broken rule.**

> **🔬 Process map: Check a candidate in this order**
>
> 1. Mark CAN / CANNOT and the requested final output.
> 2. Build the correct letter pool, selecting positions first if required.
> 3. Reject wrong lengths, missing letters and excess repetitions.
> 4. Apply order, adjacency and any first/last-letter restriction.
> 5. Check spelling, meaning and any meaning clue.
> 6. Check the remaining choices and apply any multiple-word rule.
> 7. Return exactly the requested word, count, letter or code.

Why this order? A missing letter is a decisive rejection. There is no benefit in debating a word's meaning when it already needs an unavailable tile. Once a word passes the letter test, meaning and the remaining restrictions still matter.

| Competing approaches | Which to trust | Why the other approach fails |
|---|---|---|
| “Every letter is present” versus counting copies | Count copies | A target may need two Es when the source has only one. |
| A familiar word versus exact selected positions | Exact selected positions | Unselected source letters are unavailable. |
| Same letter counts versus retained order | Apply both when order is required | Matching counts does not prove a valid sequence. |
| First valid word versus checking alternatives | Check alternatives | More than one word may fit. |
| Invent a spelling versus acknowledge uncertainty | Use recognised spelling and flag uncertainty | An attractive arrangement is not automatically an English word. |

> **தமிழில்:** முதலில் விதி; அடுத்து எழுத்துகளின் எண்ணிக்கை; பின்னர் வரிசை மற்றும் பொருள். ஒரு சொல் பழக்கமானதாக இருப்பதால் விதியை மீற அனுமதி கிடையாது. இரண்டு விடைகள் பொருந்தினால் ஒன்றை வலுக்கட்டாயமாகத் தேர்ந்தெடுக்காதே.

**When an answer key disagrees:** Re-read the exact instruction, audit counts and order, and check an unfamiliar word in a dictionary. If two options genuinely satisfy the stated rules, record the ambiguity. Do not invent a rule merely to make a supplied key work.

---

## 4. 🧮 Letter supply and repetition | எழுத்துகளின் இருப்பு

### 4.1 Standard method: cross out one tile at a time

To test **BALL** from **BALLOON**:

1. Take B: one B is available.
2. Take A: one A is available.
3. Take L: use the first L.
4. Take the next L: use the second L.
5. All target letters were supplied. O, O and N remain unused, which is allowed if using every source letter was not required.

For longer words, use a frequency list instead of repeatedly crossing out letters.

| Letter | Available in BALLOON | Needed for BALL |
|---|---|---|
| B | 1 | 1 |
| A | 1 | 1 |
| L | 2 | 2 |
| O | 2 | 0 |
| N | 1 | 0 |

**Compact rule:** For every letter, **needed ≤ available**. If **all letters exactly once** is required, every count must instead be **equal**.

This rule checks letter supply. It does not by itself establish meaning, correct order or compliance with a clue.

### 4.2 Safe elimination shortcuts

- Look first for a letter absent from the source.
- Check repeated letters in the target next.
- If every tile must be used, reject the wrong total length immediately.
- Restart with the full permitted pool for **each option**. Testing one alternative does not permanently consume tiles for the next alternative.

> **தமிழில்:** ஒவ்வொரு எழுத்துக்கும் தேவையான எண்ணிக்கை, கிடைக்கும் எண்ணிக்கையைவிட அதிகமாக இருக்கக்கூடாது. எல்லா எழுத்துகளையும் பயன்படுத்தச் சொன்னால் இரண்டும் சமமாக இருக்க வேண்டும்.

### 4.3 Five worked models A — availability and frequency

**A1. Can CAT be formed from CART, using some or all letters and allowing rearrangement?**

**Rule:** Each required occurrence must be available.

1. CAT needs C×1, A×1 and T×1.
2. CART supplies all three; R can remain unused.

**Answer:** Yes.

**Check:** An unused letter is allowed here. It would fail a different instruction demanding all four letters.

> **தமிழில்:** C, A, T கிடைக்கின்றன; R-ஐ விட்டுவிட இக்கேள்வி அனுமதிக்கிறது.

**A2. Can BOOK be formed from BROKEN without adding letters?**

**Rule:** Check repeated-letter demand.

1. BROKEN contains B, R, O, K, E, N: one of each.
2. BOOK requires O×2, but only O×1 is available.

**Answer:** No; one more O would be needed.

**Check:** All distinct letters B/O/K occur in the source, but that is insufficient.

> **தமிழில்:** O இருப்பது மட்டும் போதாது; BOOK-க்கு இரண்டு O தேவை.

**A3. Which CANNOT be formed from LETTER: TREE, REEL, TELL or LETTER? Rearrangement is allowed.**

**Rule:** Find the option exceeding the source frequency.

1. LETTER supplies L×1, E×2, T×2, R×1.
2. TREE needs T×1, R×1, E×2: valid. REEL needs R×1, E×2, L×1: valid.
3. TELL needs L×2: invalid. LETTER exactly matches the source: valid.

**Answer:** TELL.

**Check:** The question asks CANNOT; do not stop at the first valid word.

> **தமிழில்:** TELL-க்கு இரண்டு L வேண்டும்; மூலச்சொல்லில் ஒன்று மட்டுமே உள்ளது.

**A4. Which CANNOT be formed from CHARACTER: CHART, REACH, CRATE or TEACHER?**

**Rule:** Frequency audit across all options.

1. CHARACTER supplies C×2, H×1, A×2, R×2, T×1, E×1.
2. CHART, REACH and CRATE each fit these counts.
3. TEACHER needs two Es; the source supplies only one.

**Answer:** TEACHER.

**Check:** The source is long enough and contains every distinct target letter. The failure is still frequency.

> **தமிழில்:** மொத்த நீளம் போதுமானாலும் குறிப்பிட்ட எழுத்தின் எண்ணிக்கை குறையலாம்.

**A5. A single-answer item asks “Which CAN be formed from COMPUTER?” Options: CUP, MUTE, ROPE, TREE. What is wrong?**

**Rule:** A unique answer requires exactly one valid option under the stated rules.

1. COMPUTER supplies C, O, M, P, U, T, E, R once each.
2. CUP, MUTE and ROPE all fit; TREE fails because it needs E×2.
3. Three options satisfy CAN.

**Answer:** The item has multiple valid answers as written; it is not a sound single-answer question.

**Check:** Changing CAN to CANNOT would make TREE the unique answer, but do not silently rewrite a real question.

> **தமிழில்:** மூன்று விருப்பங்கள் பொருந்தினால் “முதலில் தோன்றியது” மட்டும் சரியான விடை ஆகாது.

**Stage check:** Explain why BOOK fails from BROKEN without using the vague phrase “the letters do not match.”

---

## 5. 📍 Selecting letters and finding positions | குறிப்பிட்ட இடத்தின் எழுத்து

### 5.1 Number positions, not alphabet values

In **COMPUTER**, the positions from the left are:

**1:C · 2:O · 3:M · 4:P · 5:U · 6:T · 7:E · 8:R**

The third letter of this word is **M**. That is different from the third letter of the alphabet, **C**.

For a word of length **n**, the **kth position from the right** equals position **n − k + 1 from the left**. For COMPUTER, third from the right is **8 − 3 + 1 = 6**, giving T.

**Why +1?** The last letter is first from the right and position n from the left: n − 1 + 1 = n.

### 5.2 Keep the operations separate

> **🔬 Process map: Selected letters to final answer**
>
> 1. Write the source in its current required order.
> 2. Number positions from the requested end.
> 3. Extract exactly the specified occurrences.
> 4. Form a word only if rearrangement is permitted.
> 5. Apply the meaning clue and uniqueness rule.
> 6. Count again in the final word if the question asks for its nth letter.

If the instruction says **reverse first, then select**, selection happens in the reversed word. If it says select first, then reverse the selection, follow that different sequence.

> **தமிழில்:** மூலச்சொல்லின் இடம், அகரவரிசை மதிப்பு, இறுதியில் உருவான சொல்லின் இடம் ஆகியவை வேறு. ஒவ்வொரு படியிலும் எந்தச் சொல்லில் எண்ணுகிறோம் என்பதைத் தெளிவாக வைத்துக்கொள்.

### 5.3 Five worked models B — selection and final-letter questions

**B1. Take positions 1, 2, 3 and 4 from PLANET, reading left to right. What sequence do you get?**

**Rule:** Direct positional extraction; no rearrangement requested.

1. PLANET = 1:P, 2:L, 3:A, 4:N, 5:E, 6:T.
2. Extract 1–4 in the stated order: P, L, A, N.

**Answer:** PLAN.

**Check:** Do not include E or T merely because they are in the source.

> **தமிழில்:** கேட்ட இடங்களின் எழுத்துகளை மட்டும் எடு: P, L, A, N.

**B2. Take the first four letters from the RIGHT of COMPUTER. Rearrange them to mean “not false.” What is the second letter from the LEFT of that word?**

**Rule:** Select → use meaning → read final position.

1. From the right, the selected letters are R, E, T, U.
2. The clue gives TRUE, using all four exactly once.
3. TRUE = T, R, U, E; its second letter from the left is R.

**Answer:** R.

**Check:** The second selected letter is E; the question asks about the final word instead.

> **தமிழில்:** எடுத்த எழுத்துகளின் இரண்டாவது எழுத்து அல்ல; உருவான TRUE-இன் இரண்டாவது எழுத்து R.

**B3. Use the 2nd, 3rd, 8th and 9th letters of EDUCATION to make a word meaning “reverse an action.” Find its second letter from the right.**

**Rule:** Exact selected pool followed by final-word indexing.

1. EDUCATION = 1:E, 2:D, 3:U, 4:C, 5:A, 6:T, 7:I, 8:O, 9:N.
2. D, U, O, N can form UNDO, which matches the clue.
3. From the right of UNDO: O is first and D is second.

**Answer:** D.

**Check:** Only the four selected occurrences are available, not all nine letters.

> **தமிழில்:** D, U, O, N → UNDO; வலமிருந்து இரண்டாவது D.

**B4. Reverse MARKET first. Select positions 2, 4 and 5 of the reversed word. Form the word for an organ of hearing and give its last letter.**

**Rule:** Apply operations in the stated order.

1. MARKET reversed is TEKRAM.
2. TEKRAM = 1:T, 2:E, 3:K, 4:R, 5:A, 6:M. Select E, R, A.
3. The hearing-organ clue gives EAR. Its last letter is R.

**Answer:** R.

**Check:** Selecting positions from MARKET before reversing would be a different operation.

> **தமிழில்:** முதலில் முழுச் சொல்லைத் திருப்பு; அதன் பிறகே இடங்களைத் தேர்ந்தெடு.

**B5. From LETTER, only positions 1, 5 and 6 may be used. Can REEL be formed from this selection?**

**Rule:** Available letters come from selected occurrences only.

1. LETTER = 1:L, 2:E, 3:T, 4:T, 5:E, 6:R.
2. The selected pool is L, E, R: three letters with only one E.
3. REEL needs four letters, including two Es.

**Answer:** No.

**Check:** The E at position 2 is outside the allowed selection and cannot be borrowed.

> **தமிழில்:** மூலச்சொல்லில் இன்னொரு E இருந்தாலும் அது தேர்ந்தெடுக்கப்படவில்லை; பயன்படுத்த முடியாது.

**Stage check:** In COMPUTER, fourth from the right is U. Explain this both by direct counting and by 8 − 4 + 1.

---

## 6. 🔀 Jumbles, meaning and more than one word | கலைந்த எழுத்துகளும் பொருளும்

### 6.1 A valid jumble answer must pass every test

An **anagram** preserves all letter counts. A full-letter rearrangement cannot add an S, drop an E or use one tile twice. When a meaning clue is supplied, it also restricts the answer.

**TCA → CAT** fits the clue “a domestic animal.” **ACT** uses the same letters but does not fit that clue. Without the clue, both are ordinary meaningful possibilities.

**Vocabulary habits:** Learn correct spellings and short meanings. Do not count an abbreviation, proper name, hyphenated form or obscure specialist term automatically; follow the question's stated scope. Conversely, do not reject an unfamiliar word just because it is new to you.

The following word family illustrates why finding one word does not prove uniqueness:

| Word | Simple meaning | Tamil cue |
|---|---|---|
| LEAST | Smallest amount or degree | மிகக் குறைந்த |
| STEAL | Take without permission | திருடு |
| SLATE | A rock that splits into thin layers; also used for writing/roofing | பலகையாகப் பிரியும் கல் |
| STALE | No longer fresh | புதுமை/புத்துணர்ச்சி இல்லாத |

All use **A, E, L, S, T** once each. These are examples, **not a claim to list every dictionary word** from those letters. Meanings can be checked in [Cambridge: slate](https://dictionary.cambridge.org/us/dictionary/english/slate) and [Cambridge: stale](https://dictionary.cambridge.org/us/dictionary/english/stale).

### 6.2 Counting meaningful words is not counting arrangements

For A, T, E, there are six different orders: **ATE, AET, TAE, TEA, EAT, ETA**. Whether an order counts as an accepted word depends on the specified vocabulary. AET is not automatically a word because it is an arrangement; specialised or dialect forms can complicate an unrestricted dictionary count.

**For the practice in this note:** exact counting questions give an explicit permitted word list. Count only its qualifying entries. This makes the intended scope clear instead of hiding dictionary assumptions.

Do not answer a “meaningful words” question by simply counting every possible ordering. That is a different combinatorics task.

### 6.3 Zero, one and multiple answers

Some questions say: **if no word is possible, answer X; if more than one is possible, answer Y; otherwise give a specified letter.** Read these codes every time. X and Y have no universal meanings.

| Result after checking | What to do |
|---|---|
| No accepted word | Use the question's no-word instruction. |
| Exactly one accepted word | Give the requested word or letter. |
| More than one accepted word | Use its multiple-word instruction, if supplied. |
| Multiple valid answers but no rule selecting one | Flag ambiguity; do not force uniqueness. |

> **தமிழில்:** ஒரு பொருளுள்ள சொல் கிடைத்ததும் நிறுத்தாதே. மற்ற சொற்களும் பொருந்துகின்றனவா எனப் பார். “பல சொற்கள் இருந்தால் Y” என்று கேட்டிருந்தால், எந்தச் சொல்லின் எழுத்தையும் சொல்லாமல் Y-ஐ விடையாகக் கொடு.

### 6.4 Five worked models C — meaning and ambiguity

**C1. Rearrange TCA into a word meaning “a domestic animal.”**

**Rule:** Exact letters plus meaning clue.

1. CAT uses C, A and T once each.
2. CAT matches the animal clue; ACT does not.

**Answer:** CAT.

**Check:** Letter matching alone would not distinguish CAT from ACT.

> **தமிழில்:** எழுத்துகளுடன் பொருள் குறிப்பும் பொருந்த வேண்டும்.

**C2. Rearrange LPAENT into a word meaning “a world orbiting a star.” Give its fourth letter from the left.**

**Rule:** Solve the jumble, then index the resulting word.

1. The clue gives PLANET, using P, L, A, N, E, T exactly once.
2. PLANET = 1:P, 2:L, 3:A, 4:N, 5:E, 6:T.

**Answer:** N.

**Check:** The fourth letter of the original jumble is E; that is not what was asked.

> **தமிழில்:** உருவான PLANET-இன் நான்காவது எழுத்து N.

**C3. Use A, T, E exactly once each. Count accepted words from this list only: ATE, EAT, TEA, TREE.**

**Rule:** Check every entry against the complete selected-letter inventory.

1. ATE, EAT and TEA each use A, T, E once.
2. TREE has four letters, needs R and repeats E; it fails.

**Answer:** 3 accepted words from the supplied list.

**Check:** This is a count within a stated list, not proof that no other dictionary form exists.

> **தமிழில்:** கொடுத்த பட்டியலில் பொருந்துபவை மட்டும் மூன்று.

**C4. Which listed words use all letters of STALE exactly once: LEAST, STEAL, SLATE, STALL?**

**Rule:** Equal length is necessary but not sufficient; compare frequencies too.

1. LEAST, STEAL and SLATE each contain A, E, L, S, T once.
2. STALL needs two Ls and omits E.

**Answer:** LEAST, STEAL and SLATE — three options.

**Check:** STALL is meaningful and five letters long, but it has the wrong inventory.

> **தமிழில்:** STALL பொருளுள்ள சொல் என்றாலும் E இல்லை; L அதிகம் உள்ளது.

**C5. With A, R, E, consider only ARE, EAR and ERA. Use all letters once. If more than one word is possible, answer Y; otherwise give its middle letter.**

**Rule:** Apply the multiple-word instruction before choosing a letter.

1. ARE, EAR and ERA all match the three letters.
2. There is more than one accepted word.
3. The question assigns Y to that case.

**Answer:** Y.

**Check:** EAR would give A in the middle, while ARE/ERA give R. Picking a favourite word would produce an unjustified answer.

> **தமிழில்:** பல சொற்கள் பொருந்துவதால் கேள்வியின் விதிப்படி Y.

**Stage check:** Why does STALL fail as a full anagram of STALE even though both words are valid English?

---

## 7. ➡️ Rearrangement, retained order and adjacency | வரிசை விதிகள்

### 7.1 Three different tasks

| Instruction | What is allowed? | Example |
|---|---|---|
| Rearrange available letters | Change their order | ACT from CART: A, C, T can be rearranged. |
| Retain source order; skipping allowed | Move only forward through the source | CAT from CHART: positions 1, 3, 5. |
| Consecutive letters in source order | Select an unbroken block | PLAN from PLANET: positions 1–4. |

The technical word **subsequence** means a selection that keeps order but may skip positions. **Substring** means a consecutive block. You can solve the questions without memorising these terms, but recognising them prevents confusion.

### 7.2 Standard order-check method

To test CAT in CHART while keeping order:

1. Find C at position 1.
2. Continue to the right: find A at position 3.
3. Continue to the right again: find T at position 5.

All positions increase, so CAT can be selected in order. They are not consecutive, so CAT is not an adjacent block in CHART.

For order-preserving selection, take the **earliest available matching occurrence after the previous one**. This leaves the most remaining source letters for later matches. Do not go back to an earlier position unless the question explicitly allows a different operation.

> **தமிழில்:** வரிசையைப் பேண வேண்டும் என்றால் இடமிருந்து வலமாக மட்டுமே முன்னேறு. இடையே எழுத்துகளைத் தவிர்க்கலாம் என்ற விதியும், அடுத்தடுத்த எழுத்துகளாக இருக்க வேண்டும் என்ற விதியும் வேறு.

### 7.3 Five worked models D — order restrictions

**D1. Does PLAN appear as consecutive letters in PLANET?**

**Rule:** An adjacent block has no gaps.

1. PLANET begins P, L, A, N at positions 1, 2, 3, 4.
2. The positions are consecutive and already in the required order.

**Answer:** Yes.

**Check:** No rearrangement is needed.

> **தமிழில்:** 1–4 இடங்களில் இடைவெளியின்றி PLAN உள்ளது.

**D2. Can CAT be selected from CHART without changing order? Must the selected letters be consecutive?**

**Rule:** Order and adjacency are separate properties.

1. C, A, T occur at positions 1, 3, 5.
2. These positions increase, so order is retained.
3. They have gaps, so they are not consecutive.

**Answer:** Yes if skipping is allowed; no if consecutive letters are required.

**Check:** Do not treat “in order” as automatically meaning “next to one another.”

> **தமிழில்:** வரிசை சரியாக உள்ளது; ஆனால் எழுத்துகள் அடுத்தடுத்து இல்லை.

**D3. Can ACT be selected from CART while retaining the original order?**

**Rule:** Every later target letter must occur to the right of the previous selection.

1. A is at position 2.
2. The only C is at position 1, to the left of that A.
3. There is no valid forward selection A → C → T.

**Answer:** No under retained order; yes under free rearrangement.

**Check:** A frequency test alone cannot answer an order-restricted question.

> **தமிழில்:** A-க்கு பிறகு C கிடைக்கவில்லை. வரிசை மாற்ற அனுமதித்தால் மட்டுமே ACT சாத்தியம்.

**D4. Read STOP backwards without any other rearrangement. Do you obtain POTS or TOPS?**

**Rule:** Reversal is one exact operation, not any rearrangement.

1. Read positions 4, 3, 2, 1 of STOP.
2. This gives P, O, T, S.

**Answer:** POTS.

**Check:** TOPS uses the same letters but is not the reverse of STOP.

> **தமிழில்:** பின்னிருந்து வாசித்தல் ஒரு குறிப்பிட்ட வரிசை; விருப்பப்படி மாற்றுவது அல்ல.

**D5. In BANANA, ANA occurs at positions 2–4 and 4–6. Does that make two different words?**

**Rule:** Distinct word spellings and selections of positions are different things.

1. Both listed selections spell the same sequence, ANA.
2. Changing which copies are selected does not change the resulting spelling.

**Answer:** One distinct spelling, produced by two consecutive occurrences. Whether ANA is accepted as a word is a separate vocabulary question and is not assumed here.

**Check:** A task asking for all non-consecutive selections would be a different counting task; the two adjacent occurrences are not a count of every possible selection.

> **தமிழில்:** இரண்டு இடங்களில் அதே எழுத்துத் தொடர் இருப்பதால் இரண்டு வேறு சொற்கள் ஆகாது.

**Stage check:** Describe a case where the same target passes a frequency check but fails an order check.

---

## 8. 🌍 What knowledge do you need? | தேவையான அறிவு

For this chapter, **English vocabulary and precise instruction reading** matter more than a general GK fact list.

| Knowledge | Needed here? | How to keep a useful note |
|---|---|---|
| Correct spelling | Yes | Record a word you miss, especially doubled letters. |
| Common meanings | Yes | One short meaning and Tamil cue. |
| Letter positions inside a word | Yes | Number the actual source; do not use alphabet ranks instead. |
| Common categories such as animal, object or profession | When a meaning clue supplies one | Learn the unfamiliar answer's meaning in context. |
| Capitals, currencies, inventions and dates | Not a general requirement for R09 | Add only if a particular question actually uses that knowledge. |

Useful repeated-letter reminders: **LETTER** has E×2 and T×2; **BALLOON** has L×2 and O×2; **BOOK** has O×2. The point is to count, not memorise an enormous word list.

**Small vocabulary log:** `Word → correct spelling → Tamil meaning → what confused me`. For example: **STALE → not fresh → புதுமை இல்லாத → confused with STEAL**.

### 8.1 PYQ practice without invented provenance

After the easy gate, use your actual SSC/RRB question source. Record **exam, year/date/shift or book page, exact wording, options, and answer-key source** when available. A publisher's attribution is not automatically an independently checked official key.

No verified exam-specific PYQ is reproduced in this note. The 20 models and 15 checkpoint items are original teaching exercises. They train the checklist's methods without claiming chapter frequency, marks or a future exam pattern.

For each real question, classify it as **availability / selected positions / meaning and uniqueness / order restriction**. This gives you an error pattern you can repair.

## 9. ⚠️ Common mistakes and repair

| Error | Why it fails | Repair |
|---|---|---|
| Read CAN instead of CANNOT | Solves the opposite task | Mark the instruction before checking options. |
| Check letters but not copies | Misses repetition shortages | Write counts for the repeated letters first. |
| Use an unselected occurrence | Changes the permitted pool | Write extracted letters on a separate line. |
| Confuse right and left | Reports the wrong position | Use a small indexed sequence or n − k + 1. |
| Count in the source after rearranging | Uses the wrong reference word | Underline the completed word before the final count. |
| Treat every arrangement as a word | Ignores meaning | Check vocabulary or the permitted word list. |
| Stop at the first valid answer | Misses multiple valid words | Test the remaining candidates. |
| Preserve counts but ignore order | Solves a looser task | Track increasing source positions. |
| Count the same spelling twice | Confuses positions with words | List distinct output spellings. |
| Force a rule to match a key | Conceals an ambiguous/misprinted item | Audit exact wording and flag the unresolved issue. |

**Speed:** First solve accurately without a timer. Then record your actual time on a fresh set. There is no universal 20- or 30-second limit for every beginner and every R09 format. In timed practice, move on when another reread produces no new progress, then return if time allows under your overall test strategy.

> **📌 Remember:** Fast elimination should remove demonstrably invalid options. It should not replace checking the final candidate.

---

## 10. 📝 Independent checkpoint — 15 fresh questions

**Instructions:** Work without the solved examples. Unless a question says otherwise, rearrangement is allowed, unused source letters may remain, and each supplied occurrence may be used at most once. These are original questions, not claimed PYQs.

**Checkpoint Q1.** Can RAIN be formed from TRAIN? Give one reason.

**Checkpoint Q2.** Can PEEL be formed from PLANET? Name the exact shortage if it fails.

**Checkpoint Q3.** Which CANNOT be formed from BALANCE?

A. CLEAN · B. CANAL · C. BALANCE · D. BALANCES

**Checkpoint Q4.** Can COMMON be formed from COMMUNICATION? Check the repeated letters.

**Checkpoint Q5.** Which is NOT a full-letter anagram of DANGER?

A. GARDEN · B. RANGED · C. GANDER · D. DANGERS

**Checkpoint Q6.** Extract the 2nd, 4th and 7th letters of HOSPITAL from the left, without rearranging them. Give the sequence; it need not be a meaningful word.

**Checkpoint Q7.** What is the fourth letter from the right in TRIANGLE?

**Checkpoint Q8.** Reverse FLOWER, then select positions 2, 4 and 6 from the left of the reversed word. Give the sequence in that selection order.

**Checkpoint Q9.** Select positions 1, 3, 6, 8 and 2 of TRIANGLE, counted from the left. Use all selected letters to form the name of a large striped cat. What is its second letter from the right?

**Checkpoint Q10.** Use all letters of HEART exactly once to form the name of our planet. Choose from EARTH, HEART, HEAT and HEALTH. Give the third letter from the left of the chosen word.

**Checkpoint Q11.** With A, R, T, use all letters once. Count accepted words from this list only: ART, RAT, TAR, TART.

**Checkpoint Q12.** Using all letters of TRAIN exactly once, count qualifying entries from this list only: TRAIN, RAIN, ANT, TRAINS. Keeping the original order is allowed as one arrangement.

**Checkpoint Q13.** Can SON be selected from STONE while preserving order? Does it appear as a consecutive block? Answer both parts.

**Checkpoint Q14.** Can RAGE be formed from GARDEN (a) by rearranging, and (b) by selecting while retaining source order?

**Checkpoint Q15.** From A, T, E, accept only ATE, EAT and TEA, using all letters once. If no word is possible, answer X; if more than one is possible, answer Z; otherwise give the first letter. What is your answer?

### Stop before checking

**Date:** `__` · **Unaided score:** `__/15` · **Time, if measured:** `__` · **Uncertain items:** `__`

### Answers and reasons

| Question | Answer | Check |
|---|---|---|
| Q1 | Yes | R, A, I and N are all available once; T can remain unused. |
| Q2 | No | PEEL needs E×2; PLANET supplies E×1. |
| Q3 | D — BALANCES | S is absent. CANAL fits because BALANCE supplies A×2; CLEAN and BALANCE also fit. |
| Q4 | Yes | COMMON needs C×1, O×2, M×2, N×1. COMMUNICATION supplies enough of each, including both Os and both Ms. |
| Q5 | D — DANGERS | It adds S and has seven letters. The other three preserve DANGER's six letters. |
| Q6 | OPA | HOSPITAL: 2:O, 4:P, 7:A; no rearrangement or meaning test requested. |
| Q7 | N | 8 − 4 + 1 = position 5 from the left. |
| Q8 | EOF | FLOWER → REWOLF; positions 2:E, 4:O, 6:F. |
| Q9 | E | Selected T/I/G/E/R → TIGER; second from the right is E. |
| Q10 | R | EARTH fits both letters and meaning. HEART fits the letters but not the clue; HEAT and HEALTH fail the inventory. |
| Q11 | 3 | ART, RAT and TAR fit; TART needs another T. |
| Q12 | 1 | Only TRAIN uses exactly the five supplied occurrences. RAIN/ANT omit letters; TRAINS adds S. |
| Q13 | Yes in order; no consecutively | S/O/N occur at 1/3/4, with a gap before O. |
| Q14 | (a) Yes; (b) No | For (b), R is at 3 but the only A is at 2, before it. |
| Q15 | Z | Three accepted words; use this question's multiple-word code. |

### Completion and retention

- [ ] I can explain availability versus frequency with an example.
- [ ] I can select positions correctly from either end.
- [ ] I distinguish source positions from final-word positions.
- [ ] I check meaning and recognise when more than one answer fits.
- [ ] I distinguish rearrangement, retained order and consecutive letters.

**Easy gate:** On 15 questions, **11/15** is the smallest whole-number score reaching the plan's 70% threshold. If below it, repair the relevant method and attempt fresh questions; rereading these answers is not a new independent test.

**Timed/retention gate:** Apply the master plan's **80%+ timed** criterion with **two clean unaided re-solves**, including the Day 7 and Day 21 reviews. If there were no errors, use a fresh small sample for retention. The worked examples are guided learning, not evidence that you have mastered the topic.

| Record | Fill after an actual attempt |
|---|---|
| Easy checkpoint | `__/15` · Help used: `__` |
| Actual PYQ source and result | `Source/page: __` · `__/__` |
| Fresh timed set | `__/__` · Time: `__` |
| Main error | Instruction / counts / positions / vocabulary / order / ambiguity |
| Repair | Correct rule and one clean example: `__` |
| Day 7 / Day 21 | Dates: `__ / __` · Unaided result: `__ / __` |

---

## 11. 📌 Your short revision note | சிறிய மீள்பார்வைக் குறிப்பு

Keep this as your personal quick note; the longer sections are a teaching reference.

> **🧠 Concept map: R09 in six checks**
>
> - **Instruction:** CAN/CANNOT; some/all letters; what to report.
> - **Pool:** whole source or selected positions only.
> - **Counts:** needed ≤ available; equality for all-letter anagrams.
> - **Order:** free rearrangement, retained order or consecutive block.
> - **Meaning:** correct spelling, clue and accepted vocabulary.
> - **Uniqueness:** check alternatives; obey zero/multiple-word codes.

**One example:** BOOK cannot come from BROKEN because it needs two Os and only one is supplied.

**One position rule:** kth from right = position **n − k + 1** from left.

**One warning:** A word can pass the letter test but fail the meaning or order test.

> **தமிழில்:** விதியை வாசி → சரியான எழுத்துகளை எடு → எண்ணிக்கையைச் சரிபார் → வரிசையைச் சரிபார் → பொருளைப் பார் → கேட்கப்பட்ட விடையை மட்டும் கொடு.

**Next chapter:** R14 — Logical/Alphabetical Order, following your existing Reasoning queue.

**Reference trail:** [R09 checklist](../../Plan/Subject-Checklists/REASONING-CHECKLIST.md), [teaching template](../Templates/Topic%20Explanation.md), [beginner note template](../Templates/Notes-Template-Prompt.md), and the dictionary links beside the relevant words. No source PDF or verified official PYQ was used for this chapter. General model answers follow their explicitly stated letter rules.

---

## 12. 🎯 10-Point Master Word Formation Quality Checklist

Use this diagnostic checklist to catch every standard SSC/RRB Word Formation trap before locking your answer:

| # | Diagnostic Standard | Core Rule / Formula | Common Exam Trap to Avoid | Status |
| :-: | :--- | :--- | :--- | :-: |
| **01** | **CAN vs CANNOT Inversion** | Circle **CAN** or **CANNOT / EXCEPT** before scanning options. | Selecting a valid word when the prompt asks which one *cannot* be formed. | [ ] |
| **02** | **Presence vs Frequency** | Cross out one tile per letter use; verify $\text{needed} \le \text{supplied}$. | Assuming `BOOK` comes from `BROKEN` simply because `O` appears once. | [ ] |
| **03** | **Occurrence vs Alphabet Limit** | "Use each letter once" normally uses each tile once; "do not repeat any alphabet letter" bans `LL`. | Mixing up single tile consumption with banning duplicate letters altogether. | [ ] |
| **04** | **Selected Positions Pool** | Extract *only* the stated indices into a fresh mini-pool before testing words. | Borrowing an unselected letter from the original source word. | [ ] |
| **05** | **Right-End Index Formula** | $k\text{-th from right} = n - k + 1$ from the left (for word length $n$). | Off-by-one mistake ($n - k$) when counting backward from the end. | [ ] |
| **06** | **Anagram Exact Equality** | True anagrams require identical length and identical frequency map. | Leaving out one letter or duplicating a letter when unscrambling all tiles. | [ ] |
| **07** | **Order Retention vs Jumble** | **Retain order** forbids swapping sequence; **consecutive** forbids skipping gaps. | Rearranging letters freely when the question restricts you to original sequence. | [ ] |
| **08** | **Special Multiple-Word Codes** | Check if the prompt assigns `X` for $>1$ valid words or `Y` for $0$ valid words. | Stopping at the first meaningful word (`ART`) without checking for `RAT` or `TAR`. | [ ] |
| **09** | **Meaningful Word Standard** | Rely on recognised standard English words, not invented spellings or slang. | Guessing an attractive-looking letter cluster without verifying real spelling. | [ ] |
| **10** | **Ambiguity & Boundary Respect** | If two options genuinely satisfy every stated constraint, log the ambiguity. | Inventing an unstated rule merely to force a questionable answer key. | [ ] |

---

## 13. 🌉 Curriculum Forward Bridge — R09 to R14 & Beyond

```text
┌────────────────────────┐      ┌────────────────────────┐      ┌────────────────────────┐
│  RF1/RF2 & R08         │ ───► │  R09: Word Formation   │ ───► │  R14: Logical &        │
│  Letter Indices,       │      │  Letter Pools, Counts, │      │  Alphabetical Order    │
│  Ciphers & Shifts      │      │  Anagrams & Restrictions│     │  Dictionary & Events   │
└────────────────────────┘      └────────────────────────┘      └───────────┬────────────┘
                                                                            │
                                                                            ▼
┌────────────────────────┐      ┌────────────────────────┐      ┌────────────────────────┐
│  SSC / RRB Mastery     │ ◄─── │  Verbal & Analytical   │ ◄─── │  R03: Symbols &        │
│  Full Reasoning Speed  │      │  Reasoning Accuracy    │      │  Notations             │
└────────────────────────┘      └────────────────────────┘      └────────────────────────┘
```

- **From Letter Tiles (R09) to Whole-Word Sequences (R14):** In **R09**, you manipulate *letters within a word* under count and position constraints. In **[R14 — Logical & Alphabetical Order](07-R14-Logical-and-Alphabetical-Order.md)**, each word's spelling stays locked while you order *multiple whole words or real-world stages* using left-to-right A–Z comparisons or logical dependencies.

