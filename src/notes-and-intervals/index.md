# Notes and intervals

## Notes
_Notes_ are distinct sounds that act as the most basic building block of all music. They represent the pitch played by an instrument. In western musical theory, there are 12 distinct notes. The step between two adjacent notes is called a _semitone_. Two semitones are called a _whole tone_. _Sharpening_ a note indicates playing the note one semitone above, and is written using the $\sharp$ symbol. _Flattening_ indicates playing the note one semitone below, and is written using the $\flat$ symbol. Sharps and flats are called _accidentals_.

The 12 notes are based on 7 notes named as follows: $\text{C}$, $\text{D}$, $\text{E}$, $\text{F}$, $\text{G}$, $\text{A}$, $\text{B}$. Between $\text{E}$ and $\text{F}$ and between $\text{B}$ and $\text{C}$, there is only a semitone, while between all other adjacent notes there is a whole tone. By sharpening or flattening some of these notes, we can obtain the remaining 5 notes. For example, by sharpening $\text{C}$, we obtain $\text{C}\sharp$, which is the same note as $\text{D}\flat$, obtained by flattening $\text{D}$. Two distinct note notations describing the same note are called _enharmonically equivalent_.

Thus, the remaining notes are $\text{C}\sharp$, $\text{D}\sharp$, $\text{F}\sharp$, $\text{G}\sharp$ and $\text{A}\sharp$, or equivalently $\text{D}\flat$, $\text{E}\flat$, $\text{G}\flat$, $\text{A}\flat$ and $\text{B}\flat$. Combining these with the original 7 notes, we obtain the full set of 12 distinct notes:

> [!PIANO]
> {"startNote": "C4", "octaves": 1, "displayNoteNames": true, "label": "The 12 notes"}

The set of 7 notes forms a _major scale_, and the set of all 12 notes forms the _chromatic scale_. These will be explained further in [the chapter about scales](../scales-and-keys/index.md).

These 12 notes repeat going up and down octaves. To distinguish two notes in different octaves, the octave number is added to the name, following a system called _scientific pitch notation_[^spn]. For example, $\text{A}_4$ denotes the note $\text{A}$ in the fourth octave. Each octave starts on $\text{C}$, so $\text{B}_3$ is followed by $\text{C}_4$. The most widely used pitch standard, A440[^a440], then defines $\text{A}_4$ as having the pitch 440 Hz. Doubling (or halving) the frequency moves a note up (or down) an octave. For example, $\text{A}_5$ is 880 Hz and $\text{A}_3$ is 220 Hz. All other pitches are derived from $\text{A}_4$, following a tuning system called a _musical temperament_[^musical-temperament]. There are several different temperaments, each meeting different requirements.

## Intervals
_Intervals_ are differences in pitch between two notes. For example as seen before, a whole tone (also called major second) is an interval of two semitones. Below are all the intervals between $\text{C}$ and the 12 notes. See [here](../resources/intervals.md) for a visualization of them.

| No. semitones | Note               | Interval name (Major, Minor or Perfect) | Interval name (Augmented or Diminished) |
|:-------------:| -------------------| ----------------------------------------| --------------------------------------- |
| 0             | $\text{C}$         | Perfect unison                          | Diminished second                       |
| 1             | $\text{D}\flat$    | Minor second                            | Augmented unison                        |
| 2             | $\text{D}$         | Major second                            | Diminished third                        |
| 3             | $\text{E}\flat$    | Minor third                             | Augmented second                        |
| 4             | $\text{E}$         | Major third                             | Diminished fourth                       |
| 5             | $\text{F}$         | Perfect fourth                          | Augmented third                         |
| 6             | $\text{F}\sharp$   | Tritone                                 | Diminished fifth / Augmented fourth     |
| 7             | $\text{G}$         | Perfect fifth                           | Diminished sixth                        |
| 8             | $\text{A}\flat$    | Minor sixth                             | Augmented fifth                         |
| 9             | $\text{A}$         | Major sixth                             | Diminished seventh                      |
| 10            | $\text{B}\flat$    | Minor seventh                           | Augmented sixth                         |
| 11            | $\text{B}$         | Major seventh                           | Diminished octave                       |
| 12            | $\text{C}$ (oct.)  | Perfect octave                          | Augmented seventh                       |

The terms major, minor, perfect, augmented and diminished are called interval _qualities_ (or _modifiers_). Along with a scale _degree_ (the number of the note in the scale), they describe an interval. Two intervals are enharmonically equivalent when they both describe the same difference in pitch between two notes.

### Using major, minor and perfect
These qualities relate to the 7 notes shown above (the major scale).
- An interval is perfect if the second note is the same (or on another octave), or a fifth away (above and below).
- An interval is major if it is not perfect, and the second note is a note from the major scale.
- An interval is called a tritone if the second note is precisely 6 semitones away.
- An interval is minor if it is not a tritone, and the second note is not a note from the major scale.

An interval with a major quality refers to an interval where the second note is a note from the major scale, corresponding to the associated scale degree. For example, $\text{C}$ to $\text{E}$ is a major third because $\text{E}$ is the third note in the major scale starting from $\text{C}$. 

An interval with a minor quality refers to an interval where the second note is one semitone lower than a major interval. For example, $\text{C}$ to $\text{E}\flat$ is a minor third because $\text{E}\flat$ is one semitone lower than $\text{E}$, which is the third note in the major scale starting from $\text{C}$.

### Using augmented and diminished
These qualities describe intervals that are one semitone larger or smaller than the ones above.
- An augmented interval is one semitone larger than a perfect or major interval. For example, $\text{C}$ to $\text{G}$ is a perfect fifth, so $\text{C}$ to $\text{G}\sharp$ is an augmented fifth.
- A diminished interval is one semitone smaller than a perfect or minor interval. For example, $\text{C}$ to $\text{F}$ is a perfect fourth, so $\text{C}$ to $\text{F}\flat$ is a diminished fourth. Similarly, $\text{C}$ to $\text{B}\flat$ is a minor seventh, so $\text{C}$ to $\text{B}\flat\flat$ ($\text{B}$ flattened twice) is a diminished seventh. Note that a major interval made one semitone smaller is a minor interval, not a diminished one.

These intervals always sound the same as another one. For example, $\text{F}\flat$ is enharmonically equivalent to $\text{E}$, so a diminished fourth sounds the same as a major third. Only the name changes: $\text{C}$ to $\text{F}\flat$ is still called a fourth, because it is written with an $\text{F}$, the fourth note of the major scale. In the same way, the tritone can be called an augmented fourth ($\text{C}$ to $\text{F}\sharp$) or a diminished fifth ($\text{C}$ to $\text{G}\flat$).

> [!NOTE]
> Both these systems may seem arbitrary, but they are based on the _circle of fifths_, which is a fundamental concept in music theory. It is explained in [the section about the circle of fifths](../the-circle-of-fifths/index.md).

### Above the octave
Intervals can also extend to above an octave, where the scale degree continues above 8 (the perfect octave). For example, a ninth from $\text{C}$ is $\text{D}$, but an octave further. Even though the second and ninth notes have the same name, distinguishing them is useful for denoting chords. Notes in chords also often use a slightly different interval naming system, especially in Jazz. See [the chapter about extended chords](../extended-chords/index.md).

### Inversions
_Inverting_ an interval means taking the lower note of the interval and moving it up by an octave. This produces another interval. For example let's consider the interval between $\text{C}$ and $\text{E}$. It forms a major third, because they are 4 semitones apart. Now inverting this interval would mean taking the lower note, i.e. $\text{C}$, and putting it one octave above. This leads to a minor sixth, because there are 8 semitones between $\text{E}$ and the $\text{C}$ an octave above.

Below are all the intervals within an octave, and their corresponding inversions.

<table>
  <thead>
    <tr>
      <th>Interval</th>
      <th>Inverted interval</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="text-primary">Perfect unison</td>
      <td class="text-secondary">Octave</td>
    </tr>
    <tr>
      <td class="text-primary">Minor second</td>
      <td class="text-secondary">Major seventh</td>
    </tr>
    <tr>
      <td class="text-primary">Major second</td>
      <td class="text-secondary">Minor seventh</td>
    </tr>
    <tr>
      <td class="text-primary">Minor third</td>
      <td class="text-secondary">Major sixth</td>
    </tr>
    <tr>
      <td class="text-primary">Major third</td>
      <td class="text-secondary">Minor sixth</td>
    </tr>
    <tr>
      <td class="text-primary">Perfect fourth</td>
      <td class="text-secondary">Perfect fifth</td>
    </tr>
    <tr>
      <td>Tritone</td>
      <td>Tritone</td>
    </tr>
    <tr>
      <td class="text-secondary">Perfect fifth</td>
      <td class="text-primary">Perfect fourth</td>
    </tr>
    <tr>
      <td class="text-secondary">Minor sixth</td>
      <td class="text-primary">Major third</td>
    </tr>
    <tr>
      <td class="text-secondary">Major sixth</td>
      <td class="text-primary">Minor third</td>
    </tr>
    <tr>
      <td class="text-secondary">Minor seventh</td>
      <td class="text-primary">Major second</td>
    </tr>
    <tr>
      <td class="text-secondary">Major seventh</td>
      <td class="text-primary">Minor second</td>
    </tr>
    <tr>
      <td class="text-secondary">Octave</td>
      <td class="text-primary">Perfect unison</td>
    </tr>
  </tbody>
</table>

This table shows several interesting patterns. Firstly, we notice the alternating major/minor qualities, e.g. a major third inverts to a minor sixth, a minor seventh inverts to a major second. Secondly, we observe a symmetry around the tritone: the intervals up until the tritone have the same inversions as the ones following the tritone, in reverse order.

## Transposition
A crucial concept to understand in music is _transposition_. The interval system explained above was based on $\text{C}$, meaning for example that $\text{D}$ was named a major second because it is the second note of the $\textbf{C}$ major scale. But many times, $\text{C}$ is not the reference note and as such any of the other 12 notes could be the "reference" note. This note is called the _tonic_, or the _first degree_. For example, choosing $\text{G}$ as the tonic results in $\text{C}$ being the perfect fourth of $\text{G}$, because $\text{C}$ is 5 semitones away from $\text{G}$.

Transposition works with intervals, but also with any other set of notes. Chords, scales, modes (these are concepts which will be explained later), or entire musical pieces can also be transposed, just by keeping every interval between notes the same, but moving the tonic.

[^spn]: https://en.wikipedia.org/wiki/Scientific_pitch_notation
[^a440]: https://en.wikipedia.org/wiki/A440_(pitch_standard)
[^musical-temperament]: https://en.wikipedia.org/wiki/Musical_temperament
