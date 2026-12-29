# Book audit and plan

Written on 2026-12-29, and updated as things get fixed.

- [Part 1](#part-1-audit) lists what is wrong or missing in the book today.
- [Part 2](#part-2-architecture) describes the structure of the book, and gives every topic of [TODO.md](TODO.md) a place in it.

## Summary

- **The written half is solid.** Chapters I to IV hold about 4,800 words, with good figures and clear step-by-step examples. All the mistakes found are now fixed. What remains is a few [explanations](#2-explanations-to-strengthen) and the [website](#6-website).
- **The structure is in place.** The book has 13 chapters in 4 parts, ordered by what each topic requires. Every chapter has a page with its sections.
- **Chapters V to XIII are still to be written.** They only contain headings for now, and so do four sections in chapters III and IV.

## Decisions

1. **Structure:** 13 chapters in 4 parts, as described in [Part 2](#part-2-architecture).
2. **Scope:** the book is about harmony. Rhythm is out of scope, at least for now.
3. **Numerals:** uppercase, with the quality when it is a chord: IIm7, II7, IVmaj7.

---

# Part 1: Audit

## 1. Fixed

- **Mistakes:** the triad table, the diminished intervals, the three wrong uses of "enharmonically equivalent", the note about scale degrees, the 14 keyboards with sharps instead of flats, and the interval table.
- **Front page:** it now says that rhythm isn't covered, and no longer says that the order follows your own learning.
- **Language:** the typos, the "e.g." used for "i.e.", and the repeated explanation of F and B in chapter IV.
- **Circle spelling:** the text and the figure in chapter IV now both use flats.
- **Website:** pages have a title, and adapt to phones. Keyboards and circles shrink when they are wider than the page.
- **Structure:** the chapters are grouped in 4 parts, their titles say what they are about, and their folders have the same names. Progressions now come before extended chords, and the topics of "Putting it together" are spread over 7 chapters.
- **Pentatonics:** the major and minor pentatonic scales now have their own section in chapter II.

## 2. Explanations to strengthen

**How intervals get their number (I).** The number counts letter names, so C to E♭ is a third (C, D, E) and C to D♯ is a second (C, D), even though they sound the same. The [section on augmented and diminished intervals](src/notes-and-intervals/index.md#L49) now shows this with one example (C to F♭ is a fourth), but the general rule is worth stating before the interval table. Spellings like ♯9 and ♭3 depend on it later on.

**Interval table (I, [line 20](src/notes-and-intervals/index.md#L20)).** The note column matches the major, minor and perfect names, but not the augmented and diminished ones. For example, an augmented unison is C to C♯, not C to D♭. A second note column would solve this.

**Consonance and the circle (IV, [line 29](src/the-circle-of-fifths/index.md#L29) and [line 89](src/the-circle-of-fifths/index.md#L89)).** "Close means consonant" works for the fifth (1 step), the semitone (5) and the tritone (6), but not in between. A major second is 2 steps away and a major third is 4, yet the third is more consonant. Present it as a tendency, and say where it fails.

**Root and tonic (I, [line 133](src/notes-and-intervals/index.md#L133)).** "Tonic" is used for the reference note of any interval. Chapter II then uses "tonic" for scales, and chapter III "root" for chords. Keep "tonic" for scales and keys.

**"Degree" (IV, [line 27](src/the-circle-of-fifths/index.md#L27)).** "Offset by three degrees" means three positions on the circle, not scale degrees. Use "positions" or "steps".

**Seventh chords (III, [line 99](src/chords/index.md#L99)).** Triads get a table of their intervals, but seventh chords only get keyboards. Add the same table. The augmented major 7th also appears in the scale table without ever being shown.

**Inversions (III, [line 170](src/chords/index.md#L170)).** The text explains C major, and then "see the below examples" shows A major, G minor and D major 7th. Show the C major inversions first.

## 3. Promises the book doesn't keep yet

| Where | Promise | Status |
|---|---|---|
| [I, line 57](src/notes-and-intervals/index.md#L57) | Interval qualities are explained by the circle of fifths | Chapter IV never does it |
| [I, line 60](src/notes-and-intervals/index.md#L60) | See "the chapter about extended chords" | Chapter VII, still to be written |
| [II, line 8](src/scales-and-keys/index.md#L8) | The circle explains why the major scale sounds good | Only partly covered |
| [II, line 73](src/scales-and-keys/index.md#L73) | Modes are explained "in detail later" | Chapter V, still to be written |
| [III, line 196](src/chords/index.md#L196) | Rootless voicings "will be explored later" | Chapter VIII, still to be written |
| [IV, line 4](src/the-circle-of-fifths/index.md#L4) | The circle explains how bright or dark a scale feels | Chapter V, still to be written |

The first one is worth keeping, because it works perfectly. Starting from C and counting steps on the circle:

| Direction | 1 step | 2 to 5 steps | 6 steps |
|---|---|---|---|
| Clockwise | Perfect (G) | Major (D, A, E, B) | Augmented (F♯) |
| Counter-clockwise | Perfect (F) | Minor (B♭, E♭, A♭, D♭) | Diminished (G♭) |

## 4. Conventions

- **Numerals (decided).** Uppercase, with the quality when it is a chord. Without it, Dm7 and D7 would both be "II" in C, which is ambiguous with secondary dominants. The convention still has to be explained in the book, together with chord notation.
- **Chord symbols.** Cmaj7, E7 and Em/C are used before any notation has been introduced.

## 5. Language

- [IV, lines 43 and 48](src/the-circle-of-fifths/index.md#L43) both explain that going clockwise adds sharps and going counter-clockwise adds flats, before and after the same figure. Line 48 could start directly at "This goes on until the F♯/G♭ scale".

## 6. Website

The site builds without errors or broken link warnings.

| Priority | Problem | Fix |
|---|---|---|
| High | There is no sound. Readers can't hear a tritone, a mode or a cadence. | Make keyboards playable, with a button to play the highlighted notes. |
| High | The nine unwritten chapters are published, and look the same as the others in the table of contents. | Mark them as "coming soon", or hide them until they are written. |
| Medium | The four seventh chord pages and the intervals page have no link back. | Add navigation to them too. |
| Medium | No chapter links to the glossary. | Link a term the first time it appears. |
| Medium | White labels on highlighted black keys are hard to read. | Use dark text on highlighted keys. |
| Low | `pre-processing.js`, `post-processing.js` and `pipeline.js` are no longer used, nor is the `args-parser` dependency. | Delete them. Keep `"type": "module"` in `package.json`, since `link-pages.js` needs it. |

---

# Part 2: Architecture

## Structure

Each chapter only uses what comes before it. **Bold** marks topics from the TODO list, and _new_ marks topics that aren't on it but that others depend on.

### Part 1: Foundations
_What the materials are._

| | Chapter | Content | Status |
|---|---|---|---|
| I | Notes and intervals | Notes, intervals, inversions, transposition | Written |
| II | Scales and keys | Major, the three minors, pentatonics, relative and parallel, degrees, key signatures | Written |
| III | Chords | Triads, seventh chords, _sixth and suspended chords_, **chord notation**, chords in scales, inversions, slash chords | Missing sixth chords, suspended chords and chord notation |
| IV | The circle of fifths | Diatonic scales, key signatures, intervals and their qualities, chords | Missing interval qualities and chords |
| V | Modes | **Modes and brightness**, relative and parallel view, the sound of each mode | To write |

### Part 2: Harmony in motion
_How chords follow each other, and how to play them._

| | Chapter | Content | Status |
|---|---|---|---|
| VI | Chord progressions | _Chord function_, tension and the tritone, **cadences**, _II-V-I in major and minor_, III and VI as substitutes for I (**diatonic mediants**), **turnarounds**, _guide tones_ and first **voice leading** | To write |
| VII | Extended chords | Anatomy of a major, minor and dominant chord, **each extension and its use**, chords are scales, _notes to avoid_, **arpeggios** | To write |
| VIII | Voicings | **Which notes to play**, **open and closed**, **drop 2**, _shells_, **rootless**, **voice leading** a full II-V-I, **upper structures**, **quartal**, **Kenny Barron**, **clusters** | To write |

### Part 3: Chromatic harmony
_How to use the notes outside the key._

| | Chapter | Content | Status |
|---|---|---|---|
| IX | Dominant chords | **Secondary dominants** and their **related II-V**, **shared tritones and the tritone substitution**, **descending tritones**, **altered chords**, **modes of the minor scales**, _the altered and Lydian dominant scales_ | To write |
| X | Diminished chords and symmetry | **Uses of diminished chords**, **passing chords**, _line clichés_, **pedal points**, **diminished and augmented scales**, _whole tone scale_, **Barry Harris scales** | To write |
| XI | Leaving the key | **Picardy third**, **modal interchange**, **backdoor**, **chromatic mediants**, **modulation**, **Coltrane changes** | To write |

### Part 4: Real music
_Everything applied._

| | Chapter | Content | Status |
|---|---|---|---|
| XII | The blues | _12-bar form_, dominant chords as tonic, **blues** scale, from basic to jazz blues | To write |
| XIII | Working with standards | _Song forms_, a method for analyzing a tune, **examples from standards**, **reharmonization** | To write |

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
| Voice leading | VI, VIII | First with two notes (the 3rd and the 7th), then with full voicings, right after the rootless ones |
| Augmented and diminished scales | X | From the symmetry of the chords: 3 diminished 7th chords and 4 augmented triads cover all 12 notes |
| Common chords and extensions | VII | One chord type at a time, adding one extension at a time |
| Perfect, deceptive and plagal cadences | VI | As ways to answer the tension of V |
| Tritone substitution, shared tritones | IX | One tritone belongs to two dominant chords |
| Descending tritones | IX | G7, C7, F7: the roots follow the circle while B-F, B♭-E, A-E♭ descend by semitones |
| Backdoor | XI | IVm7 and ♭VII7, borrowed from the parallel minor. It is a substitution for V, but a borrowed one, so it belongs here with a link from IX. |
| Secondary dominants | IX | Treat any chord as a temporary I, and put its V before it |
| Related II-V | IX | Put the II before a secondary dominant as well: Em7♭5 - A7 - Dm7 |
| Modes of the minor scales | IX | Just before the scales for dominant chords. In melodic minor, the 4th mode is Lydian dominant and the 7th is the altered scale. The 5th mode of harmonic minor suits V7♭9 in a minor II-V-I. |
| Usage of diminished chords | X | As dominants without a root |
| Kenny Barron voicing | VIII | Two stacks of fifths, a semitone apart |
| Rootless voicings | VIII | From the note about Em/C at the end of chapter III |
| Which notes to play | VIII | Opens the chapter. The 3rd and 7th define the chord, while the root and 5th can often go. Close intervals sound muddy in the low register. |
| Open and closed voicings | VIII | By spreading the same notes over more than an octave |
| Drop 2 voicings | VIII | The usual way from closed to open: C-E-G-B becomes G-C-E-B |
| Upper structures | VIII, IX | A triad over a dominant chord: D over C7 gives the 9, ♯11 and 13. Comes back in IX with altered chords. |
| Quartal voicings | VIII | Just before Kenny Barron, since fourths are inverted fifths. E-A-D-G-C is the whole C major pentatonic scale, and G-C-F is an inversion of Csus4. |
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
| Pedal points | X | The mirror of line clichés: the bass stays while the chords move |
| Chromatic and diatonic mediants | VI, XI | Diatonic ones are the usual substitutes for I. Chromatic ones come after modal interchange. |
| Coltrane changes | XI | Closes the chapter. Three keys a major third apart, each reached through its V: Cmaj7 - E♭7 - A♭maj7 - B7 - Emaj7 - G7 - Cmaj7. The tonics form an augmented triad, see X. |
| Reharmonization | XIII | Closes the book, by applying Part 3 to a simple tune. The running example below already does this to a turnaround. |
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

- **Parts (done).** [chapters.json](src/chapters.json) lists the chapters of each part. To add or move a chapter, change that file: the numbers, the table of contents and the navigation follow.
- **Folders.** Folders are named after the title of their chapter. Rename the folder and its links whenever a title changes.
- **Wider keyboards.** Keyboards take 300px per octave, and now shrink when they don't fit. Three octaves fit on a computer, but two-handed voicings such as Kenny Barron's will be hard to read on a phone. To solve before chapter VIII.
- **Progression figure.** A row of keyboards that highlights the notes shared between chords, before chapter VI. It would serve every chapter after it.

## Suggested order of work

1. ~~Add the viewport and the page titles.~~ Done.
2. ~~Split chapter II, group the chapters in parts, and create the pages of the new ones.~~ Done.
3. Finish the Chords chapter: chord notation, sixth chords, suspended chords, the seventh chord table, and the inversion figures (see [section 2](#2-explanations-to-strengthen)).
4. Finish the circle of fifths: interval qualities, and chords. For chords, show that I, IV and V are neighbours, and that II-V-I moves counter-clockwise (D, G, C). This leads directly to chapter VI.
5. Write Modes. It is short and the figures already exist.
6. Write Chord progressions, with sound and the progression figure. Everything after it depends on it.
7. Continue in order. Chapters IX to XI can each be published on their own.
