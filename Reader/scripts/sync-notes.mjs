import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { noteSubjects } from '../src/note-tree.js';

// Keep existing routes and draft keys stable while discovering files from disk.
const knownNotes = {
  'Reasoning/00-RF1-Letters-and-Numbers.md': { id: 'notes-reasoning-rf1', title: 'Reasoning: Letters & numbers (RF1)', label: 'RF1: Letters & numbers', icon: 'brain', subtitle: 'Alphabet positions, opposites, basic patterns, primes, squares, and cubes.' },
  'Reasoning/00-RF2-Instructions-and-Relationships.md': { id: 'notes-reasoning-rf2', title: 'Reasoning: Instructions & relationships (RF2)', label: 'RF2: Instructions & relations', icon: 'brain', subtitle: 'Step-by-step instructions, conditional rules, and relationship parsing.' },
  'Reasoning/01-R01-Analogy.md': { id: 'notes-reasoning-r01', title: 'Reasoning: Analogy masterclass (R01)', label: 'R01: Analogy', icon: 'brain', subtitle: 'Foundations, relationship taxonomy, number/letter mechanics, traps, and 30 diagnostic practice items.' },
  'Reasoning/02-R04-Classification.md': { id: 'notes-reasoning-r04', title: 'Reasoning: Classification (R04)', label: 'R04: Classification', icon: 'brain', subtitle: 'Category boundaries, odd-one-out rules, word/number/letter methods, and explained practice.' },
  'Reasoning/03-R07-Series.md': { id: 'notes-reasoning-r07', title: 'Reasoning: Series (R07)', label: 'R07: Series', icon: 'brain', subtitle: 'Number, letter and alphanumeric patterns, alternating streams, missing/wrong terms, and explained practice.' },
  'Reasoning/04-R12-Finding-the-Missing-Number.md': { id: 'notes-reasoning-r12', title: 'Reasoning: Finding the missing number (R12)', label: 'R12: Missing number', icon: 'brain', subtitle: 'Rows, columns, grids, number figures, competing rules, and explained practice.' },
  'Reasoning/05-R08-Coding-Decoding.md': { id: 'notes-reasoning-r08', title: 'Reasoning: Coding-decoding (R08)', label: 'R08: Coding-decoding', icon: 'brain', subtitle: 'Letter shifts, word codes, number and symbol mappings, conditions, and multi-step decoding.' },
  'Reasoning/06-R09-Word-Formation.md': { id: 'notes-reasoning-r09', title: 'Reasoning: Word formation (R09)', label: 'R09: Word formation', icon: 'brain', subtitle: 'English + Tamil letter counts, selected positions, jumbles, order rules, 20 worked models and independent practice.' },
  'Reasoning/07-R14-Logical-and-Alphabetical-Order.md': { id: 'notes-reasoning-r14', title: 'Reasoning: Logical & alphabetical order (R14)', label: 'R14: Logical & alphabetical order', icon: 'brain', subtitle: 'English + Tamil dictionary order, positions, event sequences, answer priority, 25 worked models and 15 independent questions.' },
  'Reasoning/08-R03-Symbols-and-Notations.md': { id: 'notes-reasoning-r03', title: 'Reasoning: Symbols & notations (R03)', label: 'R03: Symbols & notations', icon: 'brain', subtitle: 'English + Tamil operation codes, sign and number swaps, inequality chains, 35 worked models and independent practice.' },
  "Reasoning/09-R13-Arithmetical-Problems.md": {"id": "notes-reasoning-r13", "title": "Reasoning: Arithmetical Problems (R13)", "label": "R13: Arithmetical Problems", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/10-R02-Blood-Relationships.md": {"id": "notes-reasoning-r02", "title": "Reasoning: Blood Relationships (R02)", "label": "R02: Blood Relationships", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/11-R05-Direction-and-Distance.md": {"id": "notes-reasoning-r05", "title": "Reasoning: Direction & Distance (R05)", "label": "R05: Direction & Distance", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/12-R06-Calendars-Dates-and-Clocks.md": {"id": "notes-reasoning-r06", "title": "Reasoning: Calendars, Dates & Clocks (R06)", "label": "R06: Calendars, Dates & Clocks", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 25 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/13-R16-Logical-Venn-Diagrams.md": {"id": "notes-reasoning-r16", "title": "Reasoning: Logical Venn Diagrams (R16)", "label": "R16: Logical Venn Diagrams", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/14-R10-Syllogisms-Statements-and-Conclusions.md": {"id": "notes-reasoning-r10", "title": "Reasoning: Syllogisms, Statements & Conclusions (R10)", "label": "R10: Syllogisms, Statements & Conclusions", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 20 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/15-R11-Ranking-Arrangements-and-Puzzles.md": {"id": "notes-reasoning-r11", "title": "Reasoning: Ranking, Arrangements & Puzzles (R11)", "label": "R11: Ranking, Arrangements & Puzzles", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 25 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/16-R15-Cubes-and-Dice.md": {"id": "notes-reasoning-r15", "title": "Reasoning: Cubes & Dice (R15)", "label": "R15: Cubes & Dice", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/17-R17-Figure-Counting.md": {"id": "notes-reasoning-r17", "title": "Reasoning: Figure Counting (R17)", "label": "R17: Figure Counting", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/18-R19-Non-Verbal-Series.md": {"id": "notes-reasoning-r19", "title": "Reasoning: Non-verbal Series (R19)", "label": "R19: Non-verbal Series", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/19-R20-Non-Verbal-Analogy.md": {"id": "notes-reasoning-r20", "title": "Reasoning: Non-verbal Analogy (R20)", "label": "R20: Non-verbal Analogy", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/20-R21-Non-Verbal-Classification.md": {"id": "notes-reasoning-r21", "title": "Reasoning: Non-verbal Classification (R21)", "label": "R21: Non-verbal Classification", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 10 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/21-R22-Mirror-and-Water-Images.md": {"id": "notes-reasoning-r22", "title": "Reasoning: Mirror & Water Images (R22)", "label": "R22: Mirror & Water Images", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/22-R23-Paper-Cutting-Folding-and-Punching.md": {"id": "notes-reasoning-r23", "title": "Reasoning: Paper Cutting, Folding & Punching (R23)", "label": "R23: Paper Cutting, Folding & Punching", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/23-R24-Completion-of-Figural-Patterns.md": {"id": "notes-reasoning-r24", "title": "Reasoning: Completion of Figural Patterns (R24)", "label": "R24: Completion of Figural Patterns", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 15 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/24-R25-Embedded-Figures.md": {"id": "notes-reasoning-r25", "title": "Reasoning: Embedded Figures (R25)", "label": "R25: Embedded Figures", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 10 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/25-R26-Deviating-Figures.md": {"id": "notes-reasoning-r26", "title": "Reasoning: Deviating Figures (R26)", "label": "R26: Deviating Figures", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 10 worked models, 10 independent questions and a checkpoint."},
  "Reasoning/26-R18-Miscellaneous-and-Analytical-Reasoning.md": {"id": "notes-reasoning-r18", "title": "Reasoning: Miscellaneous & Analytical Reasoning (R18)", "label": "R18: Miscellaneous & Analytical Reasoning", "icon": "brain", "subtitle": "English + Tamil methods, answer priority, 70 worked models, 20 independent questions and a checkpoint."},
  'English/01-EF1-English-Basics-Sentences-and-Parts-of-Speech.md': { id: 'notes-english-ef1', title: 'English: Sentences & parts of speech (EF1)', label: 'EF1: Sentences & speech', icon: 'book-open', subtitle: 'Sentence foundations, phrases, clauses, and parts of speech.' },
  'English/02-EF2-Grammar-Basics-Nouns-Pronouns-and-Modifiers.md': { id: 'notes-english-ef2', title: 'English: Nouns & modifiers (EF2)', label: 'EF2: Nouns & modifiers', icon: 'text-aa', subtitle: 'Nouns, pronouns, adjectives, and adverbs.' },
  'English/03-EF3-Grammar-Basics-Verbs-Tenses-and-Agreement.md': { id: 'notes-english-ef3', title: 'English: Verbs, tenses & agreement (EF3)', label: 'EF3: Verbs & tenses', icon: 'pencil-line', subtitle: 'Finite verbs, tense consistency, and subject-verb agreement.' },
  'English/04-English-Fundamentals-Detailed.md': { id: 'notes-english-ef4', title: 'English: Fundamentals masterclass (EF4)', label: 'EF4: Fundamentals masterclass', icon: 'book-open', subtitle: 'Comprehensive in-depth notes from 01 Fundamentals.pdf (all 28 pages).' },
  'English/05-Tenses-Detailed.md': { id: 'notes-english-ef5', title: 'English: Tenses detailed notes (EF5)', label: 'EF5: Tenses', icon: 'pencil-line', subtitle: 'Verb forms, timelines, aspects, common errors, and source question bank.' },
  'English/06-Subject-Verb-Agreement-Detailed.md': { id: 'notes-english-sva', title: 'English: Subject-verb agreement (EF6)', label: 'EF6: Subject–Verb Agreement', icon: 'pencil-line', subtitle: 'English + Tamil lessons, 55 worked models, all 104 PDF pages, source corrections, and independent practice.' },
  'English/07-Conjunctions-Detailed.md': { id: 'notes-english-conjunctions', title: 'English: Conjunctions', label: 'English: Conjunctions', icon: 'pencil-line', subtitle: 'English + Tamil lessons, all 28 PDF pages, 50 worked models, source corrections, 30 practice questions and a 15-question checkpoint.' },
  'English/08-Nouns-Detailed.md': { id: 'notes-english-nouns', title: 'English: Nouns detailed notes', label: 'English: Nouns', icon: 'book-open', subtitle: 'English + Tamil lessons, all 33 PDF pages, 55 worked models, source corrections, 30 practice questions and a 15-question checkpoint.' },
  'English/09-Pronouns-Detailed.md': { id: 'notes-english-pronouns', title: 'English: Pronouns detailed notes', label: 'English: Pronouns', icon: 'book-open', subtitle: 'English + Tamil lessons, all 33 PDF pages, 40 worked models, source corrections, 30 practice questions and a 15-question checkpoint.' },
  'English/10-Active-and-Passive-Voice-Detailed.md': { id: 'notes-english-voice', title: 'English: Active & passive voice', label: 'English: Voice', icon: 'pencil-line', subtitle: 'English + Tamil lessons, all 96 PDF pages, 65 worked models, source corrections, 20 practice questions and a 15-question checkpoint.' },
  'English/11-Direct-and-Indirect-Speech-Detailed.md': { id: 'notes-english-speech', title: 'English: Direct & indirect speech', label: 'English: Narration', icon: 'pencil-line', subtitle: 'English + Tamil lessons, all 101 PDF pages, pronoun/tense backshift, worked models, practice and checkpoint.' },
  'English/12-Question-Tags-Detailed.md': { id: 'notes-english-question-tags', title: 'English: Question tags', label: 'English: Question tags', icon: 'pencil-line', subtitle: 'English + Tamil lessons, all 20 PDF pages, polarity, contractions, hidden negatives, worked models and checkpoint.' },
  'English/13-Adjectives-Detailed.md': { id: 'notes-english-adjectives', title: 'English: Adjectives & determiners', label: 'English: Adjectives', icon: 'book-open', subtitle: 'English + Tamil lessons, all 31 PDF pages, degrees, little/few, fair comparisons, OSASCOMP order and checkpoint.' },
  'English/14-Adverbs-Detailed.md': { id: 'notes-english-adverbs', title: 'English: Adverbs', label: 'English: Adverbs', icon: 'book-open', subtitle: 'English + Tamil adverb types, position, inversion, confusing pairs, worked models and practice.' },
  'English/15-Prepositions-Detailed.md': { id: 'notes-english-prepositions', title: 'English: Prepositions', label: 'English: Prepositions', icon: 'book-open', subtitle: 'English + Tamil time, place, direction, word patterns, source corrections and practice.' },
  'English/16-Types-of-Sentences-Detailed.md': { id: 'notes-english-sentence-types', title: 'English: Types of sentences', label: 'English: Sentence types', icon: 'pencil-line', subtitle: 'Sentence function and structure, clause counting, all ten source exercises and fresh practice.' },
  'English/17-Figures-of-Speech-Detailed.md': { id: 'notes-english-figures-of-speech', title: 'English: Figures of speech', label: 'English: Figures of speech', icon: 'book-open', subtitle: 'Twelve source devices, literal and figurative meaning, vocabulary, worked examples and practice.' },
  'English/18-Grammar-Rules-Revision-and-Verb-Patterns.md': { id: 'notes-english-grammar-rules', title: 'English: Grammar rules, verbs & articles', label: 'English: Grammar revision', icon: 'pencil-line', subtitle: 'Compilation revision with chapter links, verb patterns, modals, articles and 104 source agreement questions.' },
  'English/19-Phrases-and-Clauses-Detailed.md': { id: 'notes-english-phrases-clauses', title: 'English: Phrases & clauses', label: 'English: Phrases & clauses', icon: 'book-open', subtitle: 'English + Tamil phrase form and function, clause types, all 25 source questions and practice.' },
  'English/20-Punctuation-Detailed.md': { id: 'notes-english-punctuation', title: 'English: Punctuation', label: 'English: Punctuation', icon: 'pencil-line', subtitle: 'Sentence boundaries, commas, speech marks, colons, semicolons, all 44 source questions and practice.' },
  "English/21-E01-Common-Errors.md": {"id": "notes-english-e01", "title": "English: Common Errors (E01)", "label": "E01: Common Errors", "icon": "book-open", "subtitle": "English + Tamil methods, 25 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/22-E02-Sentence-Improvement.md": {"id": "notes-english-e02", "title": "English: Sentence Improvement (E02)", "label": "E02: Sentence Improvement", "icon": "book-open", "subtitle": "English + Tamil methods, 20 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/23-E05-Fill-in-the-Blanks.md": {"id": "notes-english-e05", "title": "English: Fill in the Blanks (E05)", "label": "E05: Fill in the Blanks", "icon": "book-open", "subtitle": "English + Tamil methods, 15 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/24-E06-Synonyms.md": {"id": "notes-english-e06", "title": "English: Synonyms (E06)", "label": "E06: Synonyms", "icon": "book-open", "subtitle": "English + Tamil methods, 15 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/25-E07-Antonyms.md": {"id": "notes-english-e07", "title": "English: Antonyms (E07)", "label": "E07: Antonyms", "icon": "book-open", "subtitle": "English + Tamil methods, 15 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/26-E08-One-Word-Substitution.md": {"id": "notes-english-e08", "title": "English: One Word Substitution (E08)", "label": "E08: One Word Substitution", "icon": "book-open", "subtitle": "English + Tamil methods, 20 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/27-E09-Idioms-Phrases-and-Phrasal-Verbs.md": {"id": "notes-english-e09", "title": "English: Idioms, Phrases and Phrasal Verbs (E09)", "label": "E09: Idioms, Phrases and Phrasal Verbs", "icon": "book-open", "subtitle": "English + Tamil methods, 15 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/28-E10-Spelling-and-Confusing-Words.md": {"id": "notes-english-e10", "title": "English: Spelling and Confusing Words (E10)", "label": "E10: Spelling and Confusing Words", "icon": "book-open", "subtitle": "English + Tamil methods, 15 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/29-E11-Sentence-Arrangement.md": {"id": "notes-english-e11", "title": "English: Sentence Arrangement (E11)", "label": "E11: Sentence Arrangement", "icon": "book-open", "subtitle": "English + Tamil methods, 15 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/30-E12-Cloze-Test.md": {"id": "notes-english-e12", "title": "English: Cloze Test (E12)", "label": "E12: Cloze Test", "icon": "book-open", "subtitle": "English + Tamil methods, 15 worked models, independent practice and a checkpoint; original teaching questions."},
  "English/31-E13-Reading-Comprehension.md": {"id": "notes-english-e13", "title": "English: Reading Comprehension (E13)", "label": "E13: Reading Comprehension", "icon": "book-open", "subtitle": "English + Tamil methods, 20 worked models, independent practice and a checkpoint; original teaching questions."},
  'General Awareness/Biology/01-Food-and-Nutrition.md': { id: 'notes-biology-01', title: 'Biology: Food & nutrition', label: 'Biology: Nutrition', icon: 'dna', subtitle: 'Components of food, balanced diet, deficiencies, and tests.' },
  'General Awareness/Biology/02-Fibre-to-Fabric.md': { id: 'notes-biology-02', title: 'Biology: Fibre to fabric', label: 'Biology: Fibre to fabric', icon: 'plant', subtitle: 'Plant and animal fibres, silk and wool processing cycles.' },
  'General Awareness/Biology/03-Categories-of-Plants.md': { id: 'notes-biology-03', title: 'Biology: Categories of plants', label: 'Biology: Plants', icon: 'plant', subtitle: 'Plant types, leaves, transport, photosynthesis, reproduction, and 45 source questions.' },
  'General Awareness/Biology/04-Body-Movements.md': { id: 'notes-biology-04', title: 'Biology: Body movements', label: 'Biology: Body movements', icon: 'dna', subtitle: 'Animal locomotion, bones, joints, muscles, 40 worked models, and 100 source questions with corrections.' },
  'General Awareness/Biology/05-Living-Organisms-Characteristics-and-Habitats.md': { id: 'notes-biology-05', title: 'Biology: Living organisms & habitats', label: 'Biology: Living organisms', icon: 'plant', subtitle: 'Life processes, habitat adaptations, 35 worked models, and 60 source questions with explanations.' },
  'General Awareness/Biology/06-Nutrition-in-Plants.md': { id: 'notes-biology-06', title: 'Biology: Nutrition in plants', label: 'Biology: Plant nutrition', icon: 'plant', subtitle: 'English + Tamil photosynthesis and plant nutrition, 40 worked models, and 60 source questions with corrections.' },
  'General Awareness/Biology/07-Nutrition-in-Animals.md': { id: 'notes-biology-07', title: 'Biology: Nutrition in animals', label: 'Biology: Animal nutrition', icon: 'dna', subtitle: 'English + Tamil digestion, teeth, enzymes, animal feeding, 50 worked models, and 100 source questions with corrections.' },
  'General Awareness/Biology/08-Respiration-in-Organisms.md': { id: 'notes-biology-08', title: 'Biology: Respiration in organisms', label: 'Biology: Respiration', icon: 'dna', subtitle: 'English + Tamil cellular respiration, breathing, gas exchange, 30 worked models, and all 40 source questions with corrections.' },
  'General Awareness/Biology/09-Transportation-in-Animals-and-Plants.md': { id: 'notes-biology-09', title: 'Biology: Transportation in animals & plants', label: 'Biology: Transportation', icon: 'dna', subtitle: 'English + Tamil blood circulation, excretion, plant transport, 30 worked models, and all 75 source questions with corrections.' },
  'General Awareness/Biology/10-Microorganisms.md': { id: 'notes-biology-10', title: 'Biology: Microorganisms', label: 'Biology: Microorganisms', icon: 'dna', subtitle: 'English + Tamil microbial groups, diseases, fermentation, preservation, nitrogen cycle, 65 worked models and all 100 source questions with corrections.' },
  'General Awareness/Biology/11-Cell-Structure-and-Functions.md': { id: 'notes-biology-11', title: 'Biology: Cell structure & functions', label: 'Biology: Cells', icon: 'dna', subtitle: 'English + Tamil cell types, osmosis, organelles, cell division, 65 worked models and all 100 source questions with corrections.' },
  'General Awareness/Biology/12-Tissues.md': { id: 'notes-biology-12', title: 'Biology: Tissues', label: 'Biology: Tissues', icon: 'dna', subtitle: 'English + Tamil plant and animal tissues, cell division, all 342 PDF pages, 60 worked models and all 100 source questions with corrections.' },
  'General Awareness/Biology/13-Diversity-in-Living-Organisms.md': { id: 'notes-biology-13', title: 'Biology: Diversity in living organisms', label: 'Biology: Diversity', icon: 'dna', subtitle: 'English + Tamil classification, kingdoms, plant and animal groups, all 285 PDF pages, 60 worked models and all 100 source questions with corrections.' }
};

export async function readNoteDocuments(notesRoot) {
  const paths = [];
  async function walk(relative = '') {
    for (const entry of await readdir(join(notesRoot, relative), { withFileTypes: true })) {
      if (entry.name.startsWith('.') || ['templates', 'assets', 'materials - pdf'].includes(entry.name.toLowerCase())) continue;
      const path = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isDirectory()) await walk(path);
      else if (entry.isFile() && /\.md$/i.test(entry.name) && !/^readme\.md$/i.test(entry.name)) {
        const top = path.split('/')[0];
        if (noteSubjects.some(s => s.name === top || s.aliases?.includes(top.toLowerCase()))) {
          paths.push(path);
        }
      }
    }
  }
  await walk();
  const rank = path => {
    const top = path.split('/')[0];
    const index = noteSubjects.findIndex(subject => subject.name === top || subject.aliases?.includes(top.toLowerCase()));
    return index < 0 ? noteSubjects.length : index;
  };
  paths.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, 'en', { numeric: true }));
  return Promise.all(paths.map(async path => {
    const parts = path.split('/');
    const folders = parts.slice(0, -1);
    const topFolder = folders[0] || '';
    const subjectDef = noteSubjects.find(item => item.name === topFolder || item.aliases?.includes(topFolder.toLowerCase())) || noteSubjects[0];
    const subject = subjectDef.name;
    folders.shift();
    const source = await readFile(join(notesRoot, path), 'utf8');
    const title = source.replace(/^\uFEFF/, '').match(/^#\s+(.+?)\s*#*\s*$/m)?.[1]
      || basename(path, '.md').replace(/^\d+[-_ ]*/, '').replace(/[-_]/g, ' ');
    const metadata = knownNotes[path];
    const fullTitle = metadata?.title || title;
    const prefix = `${folders.at(-1) || subject}:`;
    const noteLabel = fullTitle.startsWith(prefix) ? fullTitle.slice(prefix.length).trim() : fullTitle;
    return {
      id: `notes-${createHash('sha256').update(path).digest('hex').slice(0, 12)}`,
      title,
      icon: subject === 'Reasoning' ? 'brain' : folders.includes('Biology') ? 'dna' : 'book-open',
      subtitle: 'Study notes from your Notes folder.',
      ...metadata,
      group: 'Study notes',
      subject,
      folders,
      noteLabel,
      path: `Notes/${path}`
    };
  }));
}

export async function syncNotes() {
  const notesRoot = fileURLToPath(new URL('../../Notes/', import.meta.url));
  try {
    const notes = await readNoteDocuments(notesRoot);
    // Bundle only local PNG/JPEG study assets. Markdown cannot load arbitrary URLs.
    const images = {};
    async function collectImages(relative = '') {
      for (const entry of await readdir(join(notesRoot, relative), { withFileTypes: true })) {
        if (entry.name.startsWith('.')) continue;
        const path = relative ? `${relative}/${entry.name}` : entry.name;
        if (entry.isDirectory()) await collectImages(path);
        else if (entry.isFile() && path.split('/').some(part => part.toLowerCase() === 'assets') && /\.(png|jpe?g)$/i.test(path)) {
          const bytes = await readFile(join(notesRoot, path));
          const mime = bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) ? 'image/png'
            : bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 ? 'image/jpeg' : null;
          if (!mime || bytes.length > 3 * 1024 * 1024) throw new Error(`Invalid or oversized note image: ${path}`);
          images[`Notes/${path}`] = `data:${mime};base64,${bytes.toString('base64')}`;
        }
      }
    }
    await collectImages();
    const generated = new URL('../src/generated/', import.meta.url);
    await mkdir(generated, { recursive: true });
    await writeFile(new URL('note-images.js', generated), `// Generated by npm run notes.\nexport const noteImages = ${JSON.stringify(images)};\n`);
    const output = new URL('../notes.generated.js', import.meta.url);
    const content = `// Generated by npm run notes from the Notes folder. Do not edit by hand.\nexport const noteDocuments = ${JSON.stringify(notes, null, 2)};\n`;
    const previous = await readFile(output, 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
      return '';
    });
    if (previous !== content) await writeFile(output, content);
    return notes;
  } catch (error) {
    if (error.code === 'ENOENT') {
      const generated = new URL('../src/generated/', import.meta.url);
      await mkdir(generated, { recursive: true });
      const imagesFile = new URL('note-images.js', generated);
      const exists = await readFile(imagesFile, 'utf8').catch(() => null);
      if (!exists) {
        await writeFile(imagesFile, '// Generated by npm run notes.\nexport const noteImages = {};\n');
      }
      try {
        const existing = await import('../notes.generated.js');
        return existing.noteDocuments || [];
      } catch {
        return [];
      }
    }
    throw error;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const notes = await syncNotes();
  console.log(`Synced ${notes.length} study notes from Notes/.`);
}
