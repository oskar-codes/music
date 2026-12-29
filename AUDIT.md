# Book audit and plan

Written on 2026-12-29, and updated as things get fixed.

- [Part 1](#part-1-audit) lists what is wrong or missing in the book today. It uses the current chapter numbers.
- [Part 2](#part-2-architecture) describes the new structure, and gives every topic of [TODO.md](TODO.md) a place in it.

## Summary

- **The written half is solid.** Chapters I to III hold about 4,800 words, with good figures and clear step-by-step examples. All the mistakes found are now fixed. What remains is a few [explanations](#2-explanations-to-strengthen) and the [website](#7-website).
- **The other half is empty.** Chapters IV to VI contain only headings, but they are published and linked to.
- **The current outline can't hold the TODO list.** 19 of its 26 topics would land in chapter VI, "Putting it together", which has two headings.
- **The plan:** go from 6 to 13 chapters in 4 parts, ordered by what each topic requires. Most existing text stays as it is. The only written chapter to split is II.

## Decisions

1. **Structure:** 13 chapters in 4 parts, as described in [Part 2](#part-2-architecture).
2. **Scope:** the book is about harmony. Rhythm is out of scope, at least for now.
3. **Numerals:** uppercase, with the quality when it is a chord: IIm7, II7, IVmaj7.

---

# Part 1: Audit

## 1. Fixed

- **Mistakes:** the triad table, the diminished intervals, the three wrong uses of "enharmonically equivalent", the note about scale degrees, the 14 keyboards with sharps instead of flats, and the interval table.
- **Front page:** it now says that rhythm isn't covered, and no longer says that the order follows your own learning.
- **Language:** the typos, the "e.g." used for "i.e.", and the repeated explanation of F and B in chapter III.
- **Circle spelling:** the text and the figure in chapter III now both use flats.

## 2. Explanations to strengthen

**How intervals get their number (I).** The number counts letter names, so C to E♭ is a third (C, D, E) and C to D♯ is a second (C, D), even though they sound the same. The [section on augmented and diminished intervals](src/the-building-blocks/index.md#L49) now shows this with one example (C to F♭ is a fourth), but the general rule is worth stating before the interval table. Spellings like ♯9 and ♭3 depend on it later on.

**Interval table (I, [line 20](src/the-building-blocks/index.md#L20)).** The note column matches the major, minor and perfect names, but not the augmented and diminished ones. For example, an augmented unison is C to C♯, not C to D♭. A second note column would solve this.

**Consonance and the circle (III, [line 29](src/the-circle-of-fifths/index.md#L29) and [line 89](src/the-circle-of-fifths/index.md#L89)).** "Close means consonant" works for the fifth (1 step), the semitone (5) and the tritone (6), but not in between. A major second is 2 steps away and a major third is 4, yet the third is more consonant. Present it as a tendency, and say where it fails.

**Root and tonic (I, [line 133](src/the-building-blocks/index.md#L133)).** "Tonic" is used for the reference note of any interval. Chapter II then uses "root" for chords and "tonic" for scales. Keep "tonic" for scales and keys.

**"Degree" (III, [line 27](src/the-circle-of-fifths/index.md#L27)).** "Offset by three degrees" means three positions on the circle, not scale degrees. Use "positions" or "steps".

**Seventh chords (II, [line 166](src/where-the-theory-starts/index.md#L166)).** Triads get a table of their intervals, but seventh chords only get keyboards. Add the same table. The augmented major 7th also appears in the scale table without ever being shown.

**Pentatonic (III).** The minor pentatonic is used without being defined, and the major one only appears in passing. Both belong with the other scales.

**Inversions (II, [line 231](src/where-the-theory-starts/index.md#L231)).** The text explains C major, and then "see the below examples" shows A major, G minor and D major 7th. Show the C major inversions first.

## 3. Promises the book doesn't keep yet

| Where | Promise | Status |
|---|---|---|
| [I, line 57](src/the-building-blocks/index.md#L57) | Interval qualities are explained by the circle of fifths | Chapter III never does it |
| [I, line 60](src/the-building-blocks/index.md#L60) | See "the section about advanced chords" | The link goes to an empty chapter |
| [II, line 9](src/where-the-theory-starts/index.md#L9) | The circle explains why the major scale sounds good | Only partly covered |
| [II, line 58](src/where-the-theory-starts/index.md#L58) | Modes are explained "in detail later" | Empty heading |
| [II, line 257](src/where-the-theory-starts/index.md#L257) | Rootless voicings "will be explored later" | Nowhere yet |
| [III, line 4](src/the-circle-of-fifths/index.md#L4) | The circle explains how bright or dark a scale feels | Never mentioned again |

The first one is worth keeping, because it works perfectly. Starting from C and counting steps on the circle:

| Direction | 1 step | 2 to 5 steps | 6 steps |
|---|---|---|---|
| Clockwise | Perfect (G) | Major (D, A, E, B) | Augmented (F♯) |
| Counter-clockwise | Perfect (F) | Minor (B♭, E♭, A♭, D♭) | Diminished (G♭) |

## 4. Structure problems

These still apply to the current chapters. The structure in [Part 2](#part-2-architecture) solves all of them.

1. **Titles name a level, not a subject.** "Where the theory starts", "Deeper into scales", "Deeper into chords" and "Putting it together" don't tell a reader where to find anything. "The circle of fifths" does.
2. **Chapter II is two chapters.** Scales and chords are each long enough to stand alone, and later chapters depend on them separately.
3. **Chapter VI is a catch-all.** With the current outline, the TODO topics split as 3 for scales, 4 for chords, and 19 for "Putting it together".
4. **Progressions come too late.** Extensions, substitutions and voicings are all answers to "what can I do with this progression?". Readers need the progression first.

## 5. Conventions

- **Numerals (decided).** Uppercase, with the quality when it is a chord. Without it, Dm7 and D7 would both be "II" in C, which is ambiguous with secondary dominants. The convention still has to be explained in the book, together with chord notation.
- **Chord symbols.** Cmaj7, E7 and Em/C are used before any notation has been introduced.

## 6. Language

- [III, lines 43 and 48](src/the-circle-of-fifths/index.md#L43) both explain that going clockwise adds sharps and going counter-clockwise adds flats, before and after the same figure. Line 48 could start directly at "This goes on until the F♯/G♭ scale".

## 7. Website

The site builds without errors or broken link warnings.

| Priority | Problem | Fix |
|---|---|---|
| High | There is no sound. Readers can't hear a tritone, a mode or a cadence. | Make keyboards playable, with a button to play the highlighted notes. |
| High | [template.html](template/template.html) has no viewport tag, so phones show a zoomed-out desktop page and the mobile styles don't apply. | `<meta name="viewport" content="width=device-width, initial-scale=1">` |
| High | Pages have no `<title>`, so tabs, bookmarks and search results show the URL. | Fill it from the chapter title in `link-pages.js`. |
| Medium | Empty chapters are published and appear in the table of contents. | Hide them, or mark them as "coming soon". |
| Medium | The four seventh chord pages and the intervals page have no link back. | Add navigation to them too. |
| Medium | No chapter links to the glossary. | Link a term the first time it appears. |
| Medium | White labels on highlighted black keys are hard to read. | Use dark text on highlighted keys. |
| Low | `pre-processing.js`, `post-processing.js` and `pipeline.js` are no longer used, nor is the `args-parser` dependency. | Delete them. Keep `"type": "module"` in `package.json`, since `link-pages.js` needs it. |

---

# Part 2: Architecture

## Structure

This part uses the new chapter numbers. Each chapter only uses what comes before it. **Bold** marks topics from the TODO list, and _new_ marks topics that aren't on it but that others depend on.

### Part 1: Foundations
_What the materials are._

| | Chapter | Content | Source |
|---|---|---|---|
| I | Notes and intervals | Notes, intervals, inversions, transposition | The building blocks |
| II | Scales and keys | Major, the three minors, pentatonics, relative and parallel, degrees, key signatures | First half of Where the theory starts |
| III | Chords | Triads, seventh chords, _sixth and suspended chords_, **chord notation**, chords in scales, inversions, slash chords | Second half of Where the theory starts |
| IV | The circle of fifths | As today, plus interval qualities and the missing Chords section | The circle of fifths |
| V | Modes | **Modes and brightness**, relative and parallel view, the sound of each mode | Deeper into scales |

### Part 2: Harmony in motion
_How chords follow each other, and how to play them._

| | Chapter | Content | Source |
|---|---|---|---|
| VI | Chord progressions | _Chord function_, tension and the tritone, **cadences**, _II-V-I in major and minor_, III and VI as substitutes for I (**diatonic mediants**), **turnarounds**, _guide tones_ and first **voice leading** | Putting it together |
| VII | Extended chords | Anatomy of a major, minor and dominant chord, **each extension and its use**, chords are scales, _notes to avoid_, **arpeggios** | Deeper into chords |
| VIII | Voicings | **Open and closed**, _shells_, **rootless**, **Kenny Barron**, **clusters**, **voice leading** a full II-V-I | Putting it together |

### Part 3: Chromatic harmony
_How to use the notes outside the key._

| | Chapter | Content | Source |
|---|---|---|---|
| IX | Dominant chords | **Secondary dominants**, **shared tritones and the tritone substitution**, **descending tritones**, **altered chords**, _the altered and Lydian dominant scales_ | New |
| X | Diminished chords and symmetry | **Uses of diminished chords**, **passing chords**, _line clichés_, **diminished and augmented scales**, _whole tone scale_, **Barry Harris scales** | New |
| XI | Leaving the key | **Picardy third**, **modal interchange**, **backdoor**, **chromatic mediants**, **modulation** | New |

### Part 4: Real music
_Everything applied._

| | Chapter | Content | Source |
|---|---|---|---|
| XII | The blues | _12-bar form_, dominant chords as tonic, **blues** scale, from basic to jazz blues | New |
| XIII | Analyzing standards | _Song forms_, a method for analyzing a tune, **examples from standards** | New |

## Why this order

- **Modes right after the circle.** Modes are the best use of the circle, and they deliver the promise about brightness. For a fixed tonic, each mode is the same 7-note window, shifted by one step:

  | Mode, on C | Window on the circle | |
  |---|---|---|
  | Lydian | C to F♯ | Brightest |
  | Ionian | F to B | |
  | Mixolydian | B♭ to E | |
  | Dorian | E♭ to A | Centered on the tonic |
  | Aeolian | A♭ to D | |
  | Phrygian | D♭ to G | |
  | Locrian | G♭ to C | Darkest |

  The existing `[!COF]` figure can already draw this.

- **Progressions before extended chords.** A 9th or a 13th means little in isolation. Added to a II-V-I the reader already knows, each one has an audible effect.
- **Voicings before chromatic harmony.** All later examples can then be shown as they are really played. The tritone substitution, for instance, becomes obvious once the reader plays 3rds and 7ths: G7 and D♭7 share B and F, so only the bass moves.
- **Dominants, then diminished, then leaving the key.** Each builds on the previous one. A diminished 7th chord is a dominant 7♭9 without its root (C♯°7 is A7♭9 without A), so it needs secondary dominants. Part 3 then moves gradually away from the key: one chord leading back into it, one borrowed chord, and finally a new key.

## Where each TODO topic goes

| TODO topic | Chapter | How to introduce it |
|---|---|---|
| Modes, brightness | V | The shifting window on the circle |
| Modulation | XI | A borrowed chord that doesn't come back. Start with neighbouring keys, using the tip already in chapter IV. |
| Voice leading | VI, VIII | First with two notes (the 3rd and the 7th), then with full voicings |
| Augmented and diminished scales | X | From the symmetry of the chords: 3 diminished 7th chords and 4 augmented triads cover all 12 notes |
| Common chords and extensions | VII | One chord type at a time, adding one extension at a time |
| Perfect, deceptive and plagal cadences | VI | As ways to answer the tension of V |
| Tritone substitution, shared tritones | IX | One tritone belongs to two dominant chords |
| Descending tritones | IX | G7, C7, F7: the roots follow the circle while B-F, B♭-E, A-E♭ descend by semitones |
| Backdoor | XI | IVm7 and ♭VII7, borrowed from the parallel minor. It is a substitution for V, but a borrowed one, so it belongs here with a link from IX. |
| Secondary dominants | IX | Treat any chord as a temporary I, and put its V before it |
| Usage of diminished chords | X | As dominants without a root |
| Kenny Barron voicing | VIII | Two stacks of fifths, a semitone apart |
| Rootless voicings | VIII | From the note about Em/C, which moves to chapter III |
| Open and closed voicings | VIII | Opens the chapter |
| Clusters | VIII | Closes the chapter, as the opposite of open voicings |
| Barry Harris scales | X | C6 and D°7 together give C, D, E, F, G, A♭, A, B. Needs sixth chords and diminished chords. |
| Blues | XII | The first tune the reader can play in full |
| Chromaticism in progressions | IX to XI | Not a section: it is the subject of Part 3 |
| Arpeggios | VII | Stacking thirds up to the 13th (C, E, G, B, D, F, A) uses the whole scale, which demonstrates "chords are scales" |
| Altered chords | IX | After the tritone substitution: G altered and D♭ Lydian dominant contain the same notes |
| Modal interchange, modal mixture | XI | These are two names for the same thing, so merge them |
| Examples from standards | XIII | Also use one short excerpt per chapter from VI onwards |
| Turnarounds | VI | I-VI-II-V, then III-VI-II-V. See the running example below. |
| Picardy third | XI | Opens the chapter as the simplest borrowed chord: a minor piece ending on a major I |
| Passing chords | X | Diminished chords connecting two diatonic ones |
| Chromatic and diatonic mediants | VI, XI | Diatonic ones are the usual substitutes for I. Chromatic ones come after modal interchange. |
| Chord notation | III | A reference table, placed before the first chord symbol is used |

## A running example

The same turnaround can come back in every chapter from VI onwards, each time with one new idea. This links the chapters together, and gives readers something to play each time.

| Chapter | Turnaround in C | New idea |
|---|---|---|
| VI | Cmaj7 - Am7 - Dm7 - G7 | The basic form |
| VI | Em7 - Am7 - Dm7 - G7 | III replaces I |
| VII | Cmaj9 - Am9 - Dm9 - G13 | Extensions |
| VIII | The same chords, rootless | Dm9 (F-A-C-E), G13 (F-A-B-E), Cmaj9 (E-G-B-D): the notes barely move |
| IX | Em7 - A7 - Dm7 - G7 | A7 is a secondary dominant |
| IX | Em7 - E♭7 - Dm7 - D♭7 | Tritone substitutions: the bass descends chromatically |
| X | Cmaj7 - C♯°7 - Dm7 - D♯°7 - Em7 | Passing diminished chords |
| XI | Cmaj7 - Am7 - Fm7 - B♭7 | Backdoor |
| XI | Cmaj7 - E♭maj7 - A♭maj7 - D♭maj7 | Borrowed chords |
| XI | Cmaj7 - Am7 - Gm7 - C7 - Fmaj7 | Modulation to F |
| XII | C7 - A7 - Dm7 - G7 | The end of a jazz blues |

## Candidate standards

These are from memory, so check them against a lead sheet first.

| Tune | Shows |
|---|---|
| Autumn Leaves | II-V-I in a major key and its relative minor |
| So What | Dorian mode |
| Take the A Train | II7, Lydian dominant |
| The Girl from Ipanema | Tritone substitution |
| Lady Bird | Backdoor, turnaround with borrowed chords |
| Blue Bossa | Minor II-V-I, modulation |
| All the Things You Are | Circle of fifths, several modulations |

## Changes needed in the tooling

- **Parts.** `chapters.json` is a flat list. Grouping it by part needs a small change in `link-pages.js`. Numbering can stay continuous.
- **Folders.** Keep the existing folder names even when a title changes, so that links don't break. Scales can stay in `where-the-theory-starts`, and only chords move to a new folder.
- **Wider keyboards.** Keyboards are fixed at 300px per octave, so three octaves (900px) are wider than the page (890px). Two-handed voicings such as Kenny Barron's need a size option, before chapter VIII.
- **Progression figure.** A row of keyboards that highlights the notes shared between chords, before chapter VI. It would serve every chapter after it.

## Suggested order of work

1. Add the viewport and the page titles. Both are quick.
2. Split chapter II, rename the chapters, and add chord notation, sixth chords and suspended chords. This is also the moment to handle the seventh chord table, the pentatonics and the inversions from [section 2](#2-explanations-to-strengthen).
3. Finish the circle of fifths: interval qualities, and chords. For chords, show that I, IV and V are neighbours, and that II-V-I moves counter-clockwise (D, G, C). This leads directly to chapter VI.
4. Write Modes. It is short and the figures already exist.
5. Write Chord progressions, with sound and the progression figure. Everything after it depends on it.
6. Continue in order. Chapters IX to XI can each be published on their own.
