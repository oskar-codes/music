# Scales and keys

A _Scale_ is a set of notes between one note and its octave. A scale can contain any number of notes chosen from the 12 notes of the _Chromatic scale_:

> [!PIANO]
> {"startNote": "C4", "octaves": 1, "displayNoteNames": true, "label": "The 12 notes of the Chromatic scale"}

The 7 white notes ($\text{C}$, $\text{D}$, $\text{E}$, $\text{F}$, $\text{G}$, $\text{A}$ and $\text{B}$) form what is known as a major scale. More specifically, this set of notes is the $\textbf{C}$ major scale. Note that this specific set of notes originally exists because "they sound good together", but the reason for this can also be explained using the [circle of fifths](../the-circle-of-fifths/index.md).

## Scales as interval sets
A scale can be defined as a set of notes, but it is generally more useful to see it as a set of intervals. That way, one can [transpose](../notes-and-intervals/index.md#transposition) the intervals to any tonic, and obtain the corresponding scale.

Let's see an example. We denote a semitone (half-step) as $\text{H}$ and a whole step as $\text{W}$. Then, taking the notes of the $\text{C}$ major scale and starting from $\text{C}$, we have the following intervals: $\text{W}-\text{W}-\text{H}-\text{W}-\text{W}-\text{W}-\text{H}$. This is the definition of the major scale.

We can apply the same set of intervals to another tonic, using transposition. Starting for example from $\text{E}\flat$, we get the $\text{E}\flat$ major scale:

> [!PIANO]
> {"startNote": "C4", "octaves": 2, "displayNoteNames": true, "useFlats": true, "label": "The $\\\text{E}\\\flat$ major scale", "highlightedNotes": ["D#4", "F4", "G4", "G#4", "A#4", "C5", "D5", "D#5"], "play": "arpeggio"}

> [!NOTE]
> The notes here are denoted with flats ($\flat$) instead of sharps ($\sharp$). This avoids having two notes with the same name: with sharps, the scale would for example contain $\text{G}$ and $\text{G}\sharp$. With flats instead, it contains $\text{G}$ and $\text{A}\flat$, avoiding the same note name.

In addition to the major scale, the following are common scales found in several genres of music.

## The minor scale
The minor scale is defined with intervals as: $\text{W}-\text{H}-\text{W}-\text{W}-\text{H}-\text{W}-\text{W}$. It is sometimes called the natural minor scale to distinguish it from other minor scales.

For example, here is the $\text{C}$ minor scale:

> [!PIANO]
> {"startNote": "F3", "octaves": 2, "displayNoteNames": true, "useFlats": true, "label": "The $\\\text{C}$ minor scale", "highlightedNotes": ["C4", "D4", "D#4", "F4", "G4", "G#4", "A#4", "C5"], "play": "arpeggio"}

As you might have noticed, it contains the same notes as in the $\text{E}\flat$ major scale. Hence, we say that $\text{C}$ minor is the _relative minor_ of $\text{E}\flat$ major and $\text{E}\flat$ major is the _relative major_ of $\text{C}$ minor.

We also say that $\text{C}$ minor is the _parallel_ minor of the $\text{C}$ major scale, because they share the same tonic.

## The harmonic minor scale
The harmonic minor scale is the same as the minor scale, but with a _raised_ seventh scale degree. In $\text{C}$ minor, the seventh is $\text{B}\flat$, whereas in $\text{C}$ harmonic minor, the seventh is $\text{B}$.

This results in the intervals: $\text{W}-\text{H}-\text{W}-\text{W}-\text{H}-\text{WH}-\text{H}$. Where $\text{WH}$ denotes a whole step plus a half step, i.e. 3 semitones.

> [!PIANO]
> {"startNote": "F3", "octaves": 2, "displayNoteNames": true, "useFlats": true, "label": "The $\\\text{C}$ harmonic minor scale", "highlightedNotes": ["C4", "D4", "D#4", "F4", "G4", "G#4", "B4", "C5"], "play": "arpeggio"}

## The melodic minor scale
The melodic minor scale[^1] is the same as the harmonic minor scale, but with an additional raised sixth scale degree. In $\text{C}$ harmonic minor, the sixth is $\text{A}\flat$, whereas in $\text{C}$ melodic minor, the sixth is $\text{A}$.

This results in the intervals: $\text{W}-\text{H}-\text{W}-\text{W}-\text{W}-\text{W}-\text{H}$.

> [!PIANO]
> {"startNote": "F3", "octaves": 2, "displayNoteNames": true, "useFlats": true, "label": "The $\\\text{C}$ melodic minor scale", "highlightedNotes": ["C4", "D4", "D#4", "F4", "G4", "A4", "B4", "C5"], "play": "arpeggio"}

It can also be regarded as the $\text{C}$ major scale with a flattened third scale degree.

## The major and minor pentatonic scales
The major pentatonic scale is the same as the major scale, but with the fourth and seventh degrees removed. This leads to the interval set: $\text{W}-\text{W}-\text{WH}-\text{W}-\text{WH}$. This results in a scale with five notes, hence the name _pentatonic_.

> [!PIANO]
> {"startNote": "F3", "octaves": 2, "displayNoteNames": true, "useFlats": true, "label": "The $\\\text{C}$ major pentatonic scale", "highlightedNotes": ["C4", "D4", "E4", "G4", "A4", "C5"], "play": "arpeggio"}

Similarly, we can construct the minor pentatonic scale by taking the natural minor scale and removing the second and sixth scale degrees, leading to the intervals: $\text{WH}-\text{W}-\text{W}-\text{WH}-\text{W}$.

> [!PIANO]
> {"startNote": "F3", "octaves": 2, "displayNoteNames": true, "useFlats": true, "label": "The $\\\text{A}$ minor pentatonic scale", "highlightedNotes": ["A3", "C4", "D4", "E4", "G4", "A4"], "play": "arpeggio"}

You'll notice that the $\text{A}$ minor pentatonic scale contains the same notes as the $\text{C}$ major pentatonic scale. It is thus called its relative minor pentatonic scale, just like for natural minor scales and their relative major.

> [!NOTE]
> The choice of removed notes isn't arbitrary: in both of the above scales, they are $\text{F}$ and $\text{B}$. We will see later how [the circle of fifths](../the-circle-of-fifths/index.md) explains this specific choice.

## Important terminology
### Diatonic scales
A _diatonic scale_ is a seven-note scale that contains five whole steps and two half steps, in which the two half steps are separated from each other by either two or three whole steps (i.e. they are maximally separated[^2]). The major scale and natural minor scale are diatonic scales. This is explained in detail [later](../modes/index.md), but all modes of the major scale are also diatonic.

### Scale degrees
A scale _degree_ is the position of a note on the scale relative to the tonic, i.e. it is the number given to a step of the scale. It can be written using Arabic numerals or Roman numerals. For example we may say that in the $\text{E}\flat$ major scale, $\text{E}\flat$ is the $\text{I}$, or $\text{A}\flat$ is the $\text{IV}$. Notes outside the scale can also be denoted this way using flats or sharps: $\text{A}$ is the $\flat\text{V}$ ("flat five") or the $\sharp\text{IV}$ ("sharp four").

### Keys
It is important to distinguish _keys_ from scales. A scale does not necessarily imply a specific tonic, whereas a key binds a scale to a tonic. The scale should be seen as a set of notes or intervals that can be applied to any tonic, whereas a key is a specific instance of a scale with a given tonic. A key gives a _context_ to the notes of the scale.

### Key signatures
A _key signature_ is a set of sharps or flats that indicate the key of a piece of music. For example the key signature of $\text{E}\flat$ major contains three flats: $\text{B}\flat$, $\text{E}\flat$ and $\text{A}\flat$. $\text{C}$ major is the only major key with no sharps or flats in its key signature.

[^1]: In classical music, this scale usually descends as the natural minor scale, but not in Jazz. See https://en.wikipedia.org/wiki/Jazz_minor_scale
[^2]: https://en.wikipedia.org/wiki/Maximal_evenness
