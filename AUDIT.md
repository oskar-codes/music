# Book audit and plan

Written on 2026-12-29, and updated as things get fixed. Last update: 2027-01-02.

- [Part 1](#part-1-audit) lists what is wrong or missing in the book today.
- [Part 2](#part-2-architecture) describes the structure of the book, and gives every topic of [TODO.md](TODO.md) a place in it.

## Summary

- **The written half is solid.** Chapters I to IV have good figures and clear step-by-step examples. All the mistakes found are now fixed. What remains is a few [explanations](#2-explanations-to-strengthen) and the [website](#6-website).
- **The structure is in place.** The book has 13 chapters in 4 parts, ordered by what each topic requires. Every chapter has a page with its sections.
- **Chapters V to XIII are still to be written.** They only contain headings for now, and so do three sections of chapter III: sixth chords, suspended chords and chord notation. The chords section of chapter IV has two figures, but no text yet.

## Decisions

1. **Structure:** 13 chapters in 4 parts, as described in [Part 2](#part-2-architecture).
2. **Scope:** the book is about harmony. Rhythm is out of scope, at least for now.
3. **Numerals:** uppercase, with the quality when it is a chord: IIm7, II7, IVmaj7.

---

# Part 1: Audit

## 1. Fixed

- **Mistakes:** the triad table, the diminished intervals, the three wrong uses of "enharmonically equivalent", the note about scale degrees, the 14 keyboards with sharps instead of flats, and the interval table.
- **Front page:** it now says that rhythm isn't covered, and no longer says that the order follows your own learning. It also shows when the site was last updated, which is filled in automatically at each build.
- **Language:** the typos, the "e.g." used for "i.e.", and the repeated explanation of F and B in chapter IV.
- **Circle spelling:** the text and the figure in chapter IV now both use flats.
- **Website:** pages have a title, and adapt to phones. Keyboards and circles shrink when they are wider than the page.
- **Structure:** the chapters are grouped in 4 parts, their titles say what they are about, and their folders have the same names. Progressions now come before extended chords, and the topics of "Putting it together" are spread over 7 chapters.
- **Pentatonics:** the major and minor pentatonic scales now have their own section in chapter II.
- **Seventh chords (III):** they now have a table of their intervals, including the augmented major 7th.
- **Octave numbers (I):** they are now credited to scientific pitch notation instead of the A440 standard.
- **The circle of fifths (IV):** reviewed in full, and only the text of the chords section is left to write. It now explains why it uses fifths, why each step adds a sharp or a flat, where interval qualities come from, and that transposing means rotating a shape. It also says where "close means consonant" fails, and gives a first answer about brightness.
- **Footnotes:** chapters I, II and IV link to Wikipedia for what the book mentions but doesn't explain.
- **Sound:** scale, chord and interval keyboards have a play button, and light up the keys being played.
- **Navigation:** the parts of the table of contents can be folded, and the glossary is linked from the front page and from every chapter. The intervals and seventh chord pages link back to their chapter.
- **Colors:** circles can use several colors with a legend, which can be clicked to show one group at a time. Text can use the same colors. Colored text is darker in light mode.

## 2. Explanations to strengthen

**How intervals get their number (I).** The number counts letter names, so C to E♭ is a third (C, D, E) and C to D♯ is a second (C, D), even though they sound the same. The [section on augmented and diminished intervals](src/notes-and-intervals/index.md#L49) now shows this with one example (C to F♭ is a fourth), but the general rule is worth stating before the interval table. Spellings like ♯9 and ♭3 depend on it later on.

**Interval table (I, [line 20](src/notes-and-intervals/index.md#L20)).** The note column matches the major, minor and perfect names, but not the augmented and diminished ones. For example, an augmented unison is C to C♯, not C to D♭. A second note column would solve this.

**Root and tonic (I, [line 133](src/notes-and-intervals/index.md#L133)).** "Tonic" is used for the reference note of any interval. Chapter II then uses "tonic" for scales, and chapter III "root" for chords. Keep "tonic" for scales and keys.

**Inversions (III, [line 184](src/chords/index.md#L184)).** The text explains C major, and then "see the below examples" shows A major, G minor and D major 7th. Show the C major inversions first.

**Glossary.** "Negative harmony" and "Register" have no definition yet, and show up empty on the site.

## 3. Promises the book doesn't keep yet

| Where | Promise | Status |
|---|---|---|
| [I, line 60](src/notes-and-intervals/index.md#L60) | See "the chapter about extended chords" | Chapter VII, still to be written |
| [II, line 8](src/scales-and-keys/index.md#L8) | The circle explains why the major scale sounds good | Only partly covered |
| [II, line 73](src/scales-and-keys/index.md#L73) | Modes are explained "in detail later" | Chapter V, still to be written |
| [III, line 210](src/chords/index.md#L210) | Rootless voicings "will be explored later" | Chapter VIII, still to be written |
| [IV, line 30](src/the-circle-of-fifths/index.md#L30) | Modes explain how the position of the tonic determines brightness | Chapter V, still to be written |
| [IV, line 156](src/the-circle-of-fifths/index.md#L156) | Negative harmony is explained in a later chapter | Chapter XI, still to be written |

## 4. Conventions

- **Numerals (decided).** Uppercase, with the quality when it is a chord. Without it, Dm7 and D7 would both be "II" in C, which is ambiguous with secondary dominants. The convention still has to be explained in the book, together with chord notation.
- **Chord symbols.** Cmaj7, E7 and Em/C are used before any notation has been introduced, and so are C+ and C°7 in the chord figures of chapter IV. Writing the chord notation section solves all of them.

## 5. Language

Nothing left to fix. The double sharp symbol (𝄪) in chapter IV and in the glossary may look like a tiny star with some fonts. It is kept for now.

## 6. Website

The site builds without errors or broken link warnings.

| Priority | Problem | Fix |
|---|---|---|
| High | The nine unwritten chapters are published, and look the same as the others in the table of contents. | Mark them as "coming soon", or hide them until they are written. |
| Medium | Chapters link to the glossary page, but not to its terms. | Link a term the first time it appears. |
| Medium | White labels on highlighted black keys are hard to read. | Use dark text on highlighted keys. |
| Low | The piano samples require credit (CC BY 3.0), which is only given in a file next to them. | Add a line on the front page. |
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
| IV | The circle of fifths | Diatonic and pentatonic scales, key signatures, intervals and their qualities, chords, temperaments | Missing the text of the chords section |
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
| XI | Leaving the key | **Picardy third**, **modal interchange**, **backdoor**, **negative harmony**, **chromatic mediants**, **modulation**, **Coltrane changes** | To write |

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
| Augmented and diminished scales | X | From the symmetry of the chords: 3 diminished 7th chords and 4 augmented triads cover all 12 notes. The figures in chapter IV already show this. |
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
| Negative harmony | XI | After the backdoor. Mirroring the circle between C and G turns G7 into Fm6, whose notes are also those of B♭9 without its root, the backdoor chord. Announced by a note in chapter IV. |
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
3. Finish the Chords chapter: chord notation, sixth chords, suspended chords, and the inversion figures (see [section 2](#2-explanations-to-strengthen)).
4. Write the text of the chords section in the circle of fifths. Its two figures show the 4 augmented and 3 fully-diminished chords: explain that there are so few because each one can be named after any of its notes. Also show that I, IV and V are neighbours, and that II-V-I moves counter-clockwise (D, G, C). This leads directly to chapter VI. A worked example, such as finding all the chords of E♭ major, would make a good ending.
5. Write Modes. It is short and the figures already exist.
6. Write Chord progressions, with the progression figure. Everything after it depends on it.
7. Continue in order. Chapters IX to XI can each be published on their own.
