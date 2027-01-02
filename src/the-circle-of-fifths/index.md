# The circle of fifths

## Introduction
The _circle of fifths_ is a visual representation of the relationships between the 12 notes of the chromatic scale. It relates intervals, chords, and key signatures and is the foundation for understanding harmony. Practically, it can provide explanations as to why some intervals may sound dissonant, why some sets of notes may sound "good" together, or how "bright" or "dark" a scale may feel.

## Structure
The circle of fifths starts on $\text{C}$ and goes up a fifth at each step: to $\text{G}$, then to $\text{D}$, and so on until it returns to $\text{C}$. This results in the following arrangement: $\text{C}$ → $\text{G}$ → $\text{D}$ → $\text{A}$ → $\text{E}$ → $\text{B}$ → $\text{G}\flat$ → $\text{D}\flat$ → $\text{A}\flat$ → $\text{E}\flat$ → $\text{B}\flat$ → $\text{F}$ → $\text{C}$. Going up a fifth means going up 7 semitones, and since 7 and 12 are coprime[^coprime], repeatedly adding 7 modulo 12 will cycle through all 12 notes before returning to the starting note. Notice also that going counter-clockwise moves by fourths, as a fourth is the inverse interval of a fifth.

When the 12 notes are placed on a circle, it looks like this:

> [!COF]

> [!NOTE]
> Why fifths? In terms of frequencies, the fifth has the simplest frequency ratio (3:2) after the octave (2:1) so it's the closest relationship between two notes.

## Using the circle of fifths
### Diatonic scales
For the moment, the above arrangement doesn't look like much, but observe what happens if we highlight all notes of the $\text{C}$ major scale.

> [!COF]
> { "groups": [{ "color": "secondary", "notes": [11, 0, 1, 2, 3, 4, 5] }] }

The highlighted notes form a contiguous section of the circle. This is true for any diatonic scale: all notes of a diatonic scale will always form a contiguous section of 7 notes on the circle of fifths. If we consider the qualities of the chords formed on each scale degree, we get the following pattern, going clockwise: major → major → major → minor → minor → minor → diminished.

Now let's add to the circle the relative minor tonics of each major tonic. As seen previously, the tonic of a minor scale is always located 3 semitones below the tonic of its relative major scale. Thus, adding them results in this:

> [!COF]
> { "showRelativeMinors": true, "groups": [{ "color": "secondary", "notes": [11, 0, 1, 2, 3, 4, 5] }, { "color": "primary", "relativeMinors": [0, 1, 2, 8, 9, 10, 11] }] }

The highlighted notes in blue form the $\text{A}$ minor scale, which is the relative minor of $\text{C}$ major, highlighted in green. Notice how the minor scale is offset by three steps clockwise. Both scales contain the same seven notes, yet major sounds "brighter" and minor "darker". What changes is just the position of the tonic within the set of notes: starting from the first note of the block ($\text{F}$), $\text{C}$ follows immediately, while $\text{A}$ is further along. The [chapter about modes](../modes/index.md) explains how this position determines the brightness of a scale.

### Pentatonic scales
Conceptually, the circle of fifths can be used to analyze which notes might sound consonant[^consonance] together. Notes that are close to each other on the circle will tend to sound good together, while notes that are far apart will tend to sound dissonant. Note that this does not necessarily always hold: a major second is 2 steps away and a major third is 4, but the latter is more consonant.

The pentatonic scale utilizes this insight and removes from the major scale the two notes that are the furthest apart: $\text{F}$ and $\text{B}$ in the case of $\text{C}$ major as shown below. Note that these are on opposite sides of the circle, and form a tritone which is often considered the most dissonant interval. This enables the pentatonic scale to sound "smoother" and without tension. Below is shown the $\text{C}$ major pentatonic scale.

> [!COF]
> { "groups": [{ "color": "secondary", "notes": [0, 1, 2, 3, 4], "lines": [[5, 11]] }], "label": "The highlighted notes form $\\\text{C}$ major pentatonic, and the extremities $\\\text{F}$ and $\\\text{B}$ are removed as they are separated by a tritone." }

Consider each scale degree of a major scale and the quality of the chord formed on it. With the exception of diminished (seventh scale degree), if we construct each corresponding major or minor pentatonic scale, it will be contained in the overall (non-pentatonic) scale. For example, consider $\text{C}$ major. The three $\text{F}$, $\text{C}$, and $\text{G}$ major pentatonic scales are all contained in it. Logically, their relative minors $\text{D}$, $\text{A}$, and $\text{E}$ minor pentatonic are thus also in $\text{C}$ major. This makes sense as a block of 5 notes fits inside a block of 7 notes in exactly 3 positions. Adding the relative minors, we thus have 6 pentatonic scales in a major scale (or any diatonic scale).

> [!TIP]
> This is often used in melodies, where for each underlying chord, the melody uses notes from the corresponding pentatonic scale, ensuring the melody always sounds "good" by effectively removing the semitone and tritone intervals: the most dissonant ones. This provides a solid starting point to improvisation or melody writing, but can sound "boring" if overused, as it removes much of the tension and release that comes from dissonance and resolution.
> 
> Jazz pianists also often play what's referred to as _outside_ lines[^outside]. Outside in this context simply means using the non-highlighted notes as basis for melody, chords or scales.

### Key signatures
Interesting patterns also emerge when looking at key signatures. Starting from $\text{C}$, the only major key with no accidentals, each clockwise step adds a sharp to the key signature, while each counter-clockwise step adds a flat. For example, $\text{C}$ major has no sharps or flats, $\text{G}$ major has 1 sharp, $\text{D}$ major has 2 sharps, and so on. Conversely, $\text{F}$ major has 1 flat, $\text{B}\flat$ major has 2 flats, and so on. This pattern continues until all 7 possible sharps or flats are reached.

> [!COF]
> { "showKeySignatures": true }


Let's take a look back at the neighbouring $\text{C}$ and $\text{G}$ major scales:

<div style="display: flex; justify-content: space-around; flex-wrap: wrap;">
  <blockquote>
    [!COF]
    { "width": 350, "height": 350, "groups": [{ "color": "secondary", "notes": [11, 0, 1, 2, 3, 4, 5] }], "label": "$\\text{C}$ major" }
  </blockquote>

  <blockquote>
    [!COF]
    { "width": 350, "height": 350, "groups": [{ "color": "secondary", "notes": [0, 1, 2, 3, 4, 5, 6] }], "label": "$\\text{G}$ major" }
  </blockquote>
</div>

Observe how when we moved from $\text{C}$ to $\text{G}$, $\text{F}$ got replaced by $\text{F}\sharp$, so the key signature gained a sharp. If we move $\text{C}$ major counter-clockwise to obtain $\text{F}$ major, we instead have $\text{B}$ replaced by $\text{B}\flat$: the key signature gains a flat.

> [!NOTE]
> Transposing a scale, chord or interval just means rotating its shape around the circle of fifths.

When the two "directions" coincide again at the bottom of the circle, we get the $\text{F}\sharp/\text{G}\flat$ scale which can be seen as containing 6 sharps, but also 6 flats, as seen below:

<div class="svg-container" style="text-align: center;">
  <embed class="svg-embed" src="/music/assets/F-sharp-major_d-sharp-minor.svg" />
  <embed class="svg-embed" src="/music/assets/G-flat-major_e-flat-minor.svg" />

  <blockquote>
    [!CENTER]
    These two key signatures are enharmonically equivalent, i.e. they represent the same diatonic scale. We call the one on the left $\text{F}\sharp$ major and the one on the right $\text{G}\flat$ major.
  </blockquote>
</div>

This also happens to be true about the $\text{D}\flat$ and $\text{B}$ scale. $\text{D}\flat$ is enharmonically equivalent to $\text{C}\sharp$ and $\text{B}$ is enharmonically equivalent to $\text{C}\flat$.

<div class="svg-container" style="text-align: center;">
  <embed class="svg-embed" src="/music/assets/D-flat-major_b-flat-minor.svg" />
  <embed class="svg-embed" src="/music/assets/C-sharp-major_a-sharp-minor.svg" />

  <blockquote>
    [!CENTER]
    The $\text{D}\flat$ (left) and $\text{C}\sharp$ (right) major scales. Notice how $\text{C}\sharp$ has 7 sharps, continuing the clockwise increasing sharp pattern.
  </blockquote>
</div>

<div class="svg-container" style="text-align: center;">
  <embed class="svg-embed" src="/music/assets/C-flat-major_a-flat-minor.svg" />
  <embed class="svg-embed" src="/music/assets/B-major_g-sharp-minor.svg" />

  <blockquote>
    [!CENTER]
    The $\text{C}\flat$ (left) and $\text{B}$ (right) major scales. Notice how $\text{C}\flat$ has 7 flats, continuing the counter-clockwise increasing flats pattern.
  </blockquote>
</div>

> [!NOTE]
> The reason this is only the case for $\text{D}\flat$ and $\text{B}$ is because beyond these two scales, the key signatures would require double sharps or double flats, which are rarely used in practice. For example, the third scale degree of $\text{A}\sharp$ major (enharmonically equivalent to $\text{B}\flat$ major) would be $\text{C}$𝄪 ($\text{C}\sharp\sharp$).

> [!TIP]
> This pattern of increasing sharps/flats is often used in music for key changes, e.g. songs will often move from let's say $\text{C}$ major to $\text{F}$ major as they are next to each other on the circle of fifths and thus only differ by one sharpened or flattened note.

### Intervals
Combining two notes on the circle of fifths to form an interval provides insight on its consonance, as mentioned before. Two notes exactly opposite to each other form a tritone, one of the most dissonant intervals. Moving one note closer, the interval becomes a minor second on one side, and its inversion, a major seventh, on the other.

<div style="display: flex; justify-content: space-around; flex-wrap: wrap;">
  <blockquote>
    [!COF]
    { "width": 350, "height": 350, "groups": [{ "color": "neutral", "notes": [6], "linesFrom": 0 }], "label": "$\\text{C}$ and $\\text{F}\\sharp$ form a tritone" }
  </blockquote>

  <blockquote>
    [!COF]
    { "width": 350, "height": 350, "groups": [{ "color": "tertiary", "notes": [7], "linesFrom": 0 }, { "color": "primary", "notes": [5], "linesFrom": 0 }], "label": "$\\text{C} - \\text{D}\\flat$: minor second, $\\text{C} - \\text{B}$: major seventh"}
  </blockquote>
</div>

Let's look at interval qualities. Below are all intervals relative to $\text{C}$.

> [!COF]
> {
>   "showSeparators": false,
>   "interactive": true,
>   "groups": [
>     { "color": "secondary", "label": "Perfect", "notes": [1, 11], "linesFrom": 0 },
>     { "color": "primary", "label": "Major", "notes": [2, 3, 4, 5], "linesFrom": 0 },
>     { "color": "tertiary", "label": "Minor", "notes": [7, 8, 9, 10], "linesFrom": 0 },
>     { "color": "neutral", "label": "Tritone", "notes": [6], "linesFrom": 0 }
>   ]
> }

We observe that $\text{C}$ sits between the two notes it forms a <span class="text-secondary">perfect</span> interval with: $\text{F}$ (<span class="text-secondary">perfect</span> fourth), and $\text{G}$ (<span class="text-secondary">perfect</span> fifth). Going clockwise on the circle, we then obtain four <span class="text-primary">major</span> intervals relative to $\text{C}$:
- $\text{C}-\text{D}$: <span class="text-primary">major</span> second
- $\text{C}-\text{A}$: <span class="text-primary">major</span> sixth
- $\text{C}-\text{E}$: <span class="text-primary">major</span> third
- $\text{C}-\text{B}$: <span class="text-primary">major</span> seventh

Conversely, moving counter-clockwise on the circle after the <span class="text-secondary">perfect</span> fourth shows the four <span class="text-tertiary">minor</span> intervals relative to $\text{C}$:
- $\text{C}-\text{B}\flat$: <span class="text-tertiary">minor</span> seventh
- $\text{C}-\text{E}\flat$: <span class="text-tertiary">minor</span> third
- $\text{C}-\text{A}\flat$: <span class="text-tertiary">minor</span> sixth
- $\text{C}-\text{D}\flat$: <span class="text-tertiary">minor</span> second

And again, opposite to $\text{C}$ we have the tritone: reached clockwise, it is an augmented fourth ($\text{F}\sharp$), and counter-clockwise, a diminished fifth ($\text{G}\flat$).

> [!NOTE]
> A clear symmetry emerges on the circle: minor on the left side, major on the right side. This symmetry comes from inversion: each interval on one side is the inversion of the one facing it. Mirroring notes across the circle is also the idea behind _negative harmony_[^negative-harmony], which uses a slightly different axis. A detailed explanation will follow in [a later chapter](../leaving-the-key/index.md#negative-harmony).

### Chords


## A note on musical temperaments
An important thing to know is that twelve pure fifths (one turn around the circle) overshoot seven octaves (staying on the same note), as $\left(\frac32\right)^{12}\approx129.75$ and $\left(\frac21\right)^{7}=128$, which is why we have musical temperaments. For example, equal temperament replaces the $\frac32=1.5$ ratio of the fifth with $2^{7/12}\approx1.4983$, so when we go up 12 fifths, we have $\left(2^{7/12}\right)^{12}=2^7$ which is 7 octaves. It is mathematically impossible for both fifths and octaves to be pure, so every temperament is a compromise, which is why several exist.

[^coprime]: https://en.wikipedia.org/wiki/Coprime_integers
[^consonance]: https://en.wikipedia.org/wiki/Consonance_and_dissonance
[^outside]: https://en.wikipedia.org/wiki/Outside_(jazz)
[^negative-harmony]: https://en.wikipedia.org/wiki/Negative_harmony
