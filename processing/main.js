
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    // Run all processes
    Object.values(processes).forEach(p => p());
    window.addEventListener('resize', processes.fitFigures);
  });

  const playModes = ['arpeggio', 'block', 'arpeggio+block'];

  // Load Tone.js once, and only on the pages that need it
  let tone;
  const loadTone = () => tone ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/music/tone/Tone.js';
    script.onload = resolve;
    script.onerror = () => {
      tone = undefined; // Try again on the next click
      reject(new Error('Could not load Tone.js'));
    };
    document.head.appendChild(script);
  });

  // Load the piano samples once, the first time something is played
  let piano;
  const loadPiano = () => piano ??= new Promise((resolve, reject) => {
    const urls = {};
    for (const note of ['C3', 'D#3', 'F#3', 'A3', 'C4', 'D#4', 'F#4', 'A4', 'C5', 'D#5', 'F#5', 'A5', 'C6']) {
      urls[note] = `${note.replace('#', 's')}.mp3`;
    }
    const sampler = new Tone.Sampler({
      urls,
      baseUrl: '/music/tone/samples/',
      release: 0.5,
      volume: 0,
      onload: () => resolve(sampler),
      onerror: error => {
        piano = undefined;
        reject(error);
      }
    }).toDestination();
  });

  // Play notes one by one going up (arpeggio), together (block), or both in a row (arpeggio+block),
  // and light up their keys on the given keyboard
  let timers = [];
  let playCount = 0;
  async function playNotes(notes, mode, keyboard) {
    const id = ++playCount;
    await loadTone();
    await Tone.start(); // Browsers only allow sound after a click
    Tone.getContext().lookAhead = 0; // Play right away, in sync with the keys
    const sampler = await loadPiano();
    if (id !== playCount) return; // Something else was played while loading

    // Stop what is still playing
    timers.forEach(clearTimeout);
    timers = [];
    sampler.releaseAll();
    document.querySelectorAll('.piano .playing').forEach(key => key.classList.remove('playing'));

    const press = (...notes) => {
      sampler.triggerAttack(notes);
      setPlaying(notes, true);
    };
    const release = (...notes) => {
      sampler.triggerRelease(notes);
      setPlaying(notes, false);
    };
    // Search inside the keyboard, because every keyboard uses the same ids for its keys
    const setPlaying = (notes, playing) => {
      for (const key of keyboard.querySelectorAll('li')) {
        if (notes.includes(key.id)) key.classList.toggle('playing', playing);
      }
    };

    const midi = note => Tone.Frequency(note).toMidi();
    const sorted = [...new Set(notes)].sort((a, b) => midi(a) - midi(b));
    const at = (time, callback) => timers.push(setTimeout(callback, time));

    let time = 0;
    if (mode.includes('arpeggio')) {
      for (const note of sorted) {
        at(time, () => press(note));
        time += 350;
        at(time, () => release(note));
      }
      time += 150;
    }
    if (mode.includes('block')) {
      at(time, () => press(...sorted));
      at(time + 2000, () => release(...sorted));
    }
  }
  
  // Turn a title into an id usable in links
  const slugify = text => text.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');

  const processes = {
    setHtmlLinks() {
      const links = document.querySelectorAll('a');
      for (const a of links) {
        if (a.href.includes('index.md')) {
          a.href = a.href.replace(/index\.md/, '');
          continue;
        }

        if (a.href.includes('.md')) {
          a.href = a.href.replace(/\.md/, '.html');
        }
      }
    },

    setPianos() {
      let index = 0;
      const blockquotes = document.querySelectorAll('blockquote');
      for (const blockquote of blockquotes) {
        const text = blockquote.textContent;
        if (!text.includes('[!PIANO]')) continue;

        const dataText = text.replace('[!PIANO]', '');
        const data = JSON.parse(dataText);

        const {
          startNote = 'A4',
          octaves = 2,
          highlightedNotes = [],
          secondaryHighlightedNotes = [],
          displayNoteNames = false,
          label = "",
          useFlats = false,
          play = ""
        } = data;

        const container = document.createElement('div');
        container.classList.add('piano');
        container.dataset.width = octaves * 300;

        const div = document.createElement('div');
        div.id = `piano-${index}`;

        container.appendChild(div);
        if (label) {
          const p = document.createElement('p');
          p.className = 'figure-label';
          p.textContent = label;
          container.appendChild(p);
        }

        if (playModes.includes(play)) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'play-button';
          button.innerHTML = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3 1.5v13l11-6.5z" fill="currentColor"/></svg>Play';
          button.addEventListener('click', () => {
            playNotes([...highlightedNotes, ...secondaryHighlightedNotes], play, div).catch(console.error);
          });
          container.appendChild(button);
          loadTone().catch(console.error);
        } else if (play !== '') {
          console.warn(`Unknown play mode "${play}". Use one of: ${playModes.join(', ')}`);
        }

        blockquote.parentNode.insertBefore(container, blockquote);
        blockquote.parentNode.removeChild(blockquote);


        window.keyboard = new QwertyHancock({
          id: div.id,
          width: octaves * 300,
          height: 150,
          startNote,
          octaves,
          whiteNotesColour: 'white',
          blackNotesColour: 'black',
          activeColour: 'var(--piano-highlight-color)',
          secondaryActiveColour: 'var(--piano-secondary-highlight-color)',
          musicalTyping: false,
          enableMouse: false,
          displayNoteNames,
          highlightedNotes,
          secondaryHighlightedNotes,
          useFlats
        });

        index++;
      }
    },

    centerBlockquotes() {
      const blockquotes = document.querySelectorAll('blockquote');
      for (const blockquote of blockquotes) {
        const text = blockquote.textContent;
        if (!text.includes('[!CENTER]')) continue;

        const contents = blockquote.innerHTML.replace('[!CENTER]', '');
        blockquote.style.textAlign = 'center';
        blockquote.style.borderLeft = 'none';
        blockquote.innerHTML = contents;
      }
    },

    circleOfFifthsBlockquotes() {
      const blockquotes = document.querySelectorAll('blockquote');
      for (const blockquote of blockquotes) {
        const text = blockquote.textContent;
        if (!text.includes('[!COF]')) continue;

        const dataText = text.replace('[!COF]', '').trim();

        const {
          width = 500,
          height = 500,
          noteRadius = 30,
          showSeparators = true,
          showRelativeMinors = false,
          groups = [],
          interactive = false, // Click a label of the legend to dim the other groups
          showKeySignatures = false,
          label = ""
        } = dataText ? JSON.parse(dataText) : {};

        const colors = {
          primary: 'var(--piano-highlight-color)',
          secondary: 'var(--piano-secondary-highlight-color)',
          tertiary: 'var(--piano-tertiary-highlight-color)',
          neutral: 'var(--fgColor-default)'
        };

        // Each group colors notes, relative minors and lines. Lines are pairs of notes (lines),
        // and/or go from one note to all notes of the group (linesFrom). Labels are shown as a legend.
        const noteStyles = {};
        const relativeMinorStyles = {};
        const allLines = [];
        let legend = '';
        groups.forEach(({ color, label, notes = [], relativeMinors = [], lines = [], linesFrom }, group) => {
          const style = { color: colors[color], group };
          for (const note of notes) noteStyles[note] = style;
          for (const note of relativeMinors) relativeMinorStyles[note] = style;
          const pairs = linesFrom === undefined ? lines : [...lines, ...notes.map(note => [linesFrom, note])];
          for (const [from, to] of pairs) allLines.push({ from, to, ...style });
          if (label) {
            legend += interactive
              ? `<button type="button" class="text-${color}" data-group="${group}" aria-pressed="false">${label}</button>`
              : `<span class="text-${color}">${label}</span>`;
          }
        });

        const cx = width / 2;
        const cy = height / 2;
        const radius = height / 2 - 50;

        // List of SVG files for key signatures, stored in /music/assets/
        const keySignatures = [
          'C-major_a-minor',
          'G-major_e-minor',
          'D-major_b-minor',
          'A-major_f-sharp-minor',
          'E-major_c-sharp-minor',
          'B-major_g-sharp-minor',
          'F-sharp-major_d-sharp-minor',
          'D-flat-major_b-flat-minor',
          'A-flat-major_f-minor',
          'E-flat-major_c-minor',
          'B-flat-major_g-minor',
          'F-major_d-minor'
        ]

        blockquote.outerHTML = `
          <div class="circle-of-fifths" data-width="${width}">
            <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
              <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="var(--cof-line)" stroke-width="2"/>
              ${
                // Separators between notes
                showSeparators ? `
                <g fill="white">
                  ${
                    Array.from({length: 6}).map((_, i) => {
                      const angle = (i / 12) * 2 * Math.PI - Math.PI / 2 + Math.PI / 12;
                      const x1 = cx + (radius + 40) * Math.cos(angle);
                      const y1 = cy + (radius + 40) * Math.sin(angle);
                      const x2 = cx - (radius + 40) * Math.cos(angle);
                      const y2 = cy - (radius + 40) * Math.sin(angle);
                      return `<line stroke-linecap="round" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--cof-line)" stroke-width="2"/>`;
                    }).join('')
                  }
                </g>
              ` : ''}
              <g stroke="white" stroke-width="2">
                ${
                  // Lines connecting pairs of notes
                  allLines.map(({ from, to, color, group }) => {
                    const angleFrom = (from / 12) * 2 * Math.PI - Math.PI / 2;
                    const angleTo = (to / 12) * 2 * Math.PI - Math.PI / 2;

                    const x1 = cx + (radius - noteRadius) * Math.cos(angleFrom);
                    const y1 = cy + (radius - noteRadius) * Math.sin(angleFrom);
                    const x2 = cx + (radius - noteRadius) * Math.cos(angleTo);
                    const y2 = cy + (radius - noteRadius) * Math.sin(angleTo);

                    const lineAngle = Math.atan2(y2 - y1, x2 - x1);
                    const offsetX = 20 * Math.cos(lineAngle);
                    const offsetY = 20 * Math.sin(lineAngle);

                    return `<line data-group="${group}" stroke-linecap="round" style="border-radius: 3px;" stroke-width="3" stroke="${color}" x1="${x1 + offsetX}" y1="${y1 + offsetY}" x2="${x2 - offsetX}" y2="${y2 - offsetY}"/>`;
                  }).join('')
                }
              </g>
            </svg>
            <div class="notes-container" style="width: ${width}px; height: ${height}px;">
              ${
                // Notes around the circle. They are on top of the SVG instead of in a foreignObject,
                // because Safari doesn't apply the zoom of fitFigures() there.
                Array.from({length: 12}).map((_, i) => {
                  const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
                  const x = cx + (radius - noteRadius) * Math.cos(angle);
                  const y = cy + (radius - noteRadius) * Math.sin(angle);
                  const noteName = [
                    'C', 'G', 'D', 'A', 'E', 'B',
                    'F# / Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F'
                  ][i];
                  let note = "";
                  if (i === 6) {
                    note = '\\text{F}\\sharp / \\text{G}\\flat';
                  } else {
                    const modifier = noteName.includes('#') ? '\\sharp' :
                                     noteName.includes('b') ? '\\flat' : '';
                    const baseNote = noteName.replace('#', '').replace('b', '');
                    note = `\\text{${baseNote}}${modifier}`;
                  }

                  // Compute font size based on the size of the circle
                  const normalFontSize = Math.max(16, Math.min(24, radius / 10));
                  const relativeFontSize = Math.max(12, Math.min(20, radius / 12));

                  let relativeMinor = "";
                  if (showRelativeMinors) {
                    const relMinorIndex = (i + 9) % 12;
                    const relAngle = (relMinorIndex / 12) * 2 * Math.PI - Math.PI / 2;
                    const relX = cx + (radius - noteRadius - 60) * Math.cos(relAngle);
                    const relY = cy + (radius - noteRadius - 60) * Math.sin(relAngle);
                    const relNoteName = [
                      'a', 'e', 'b', 'f#', 'c#', 'g#',
                      'd# / eflat', 'bflat', 'f', 'c', 'g', 'd'
                    ][relMinorIndex];
                    let relNote = "";
                    if (relMinorIndex === 6) {
                      relNote = '\\text{d}\\sharp / \\text{e}\\flat';
                    } else {
                      const relModifier = relNoteName.includes('#') ? '\\sharp' :
                                         relNoteName.includes('flat') ? '\\flat' : '';
                      const relBaseNote = relNoteName.replace('#', '').replace('flat', '');
                      relNote = `\\text{${relBaseNote}}${relModifier}`;
                    }

                    relativeMinor = `
                      <div class="note-name" data-group="${relativeMinorStyles[relMinorIndex]?.group ?? ''}" style="color: ${relativeMinorStyles[relMinorIndex]?.color ?? ''}; left: ${relX - 30}px; top: ${relY - 20}px; width: 60px; font-size: ${relativeFontSize}px;">
                        $${relNote}$
                      </div>
                    `;
                  }

                  return `
                    <div class="note-name" data-group="${noteStyles[i]?.group ?? ''}" style="color: ${noteStyles[i]?.color ?? ''}; left: ${x - 40}px; top: ${y - 20}px; width: 80px; font-size: ${normalFontSize}px;">
                      $${note}$
                    </div>
                    ${relativeMinor}
                  `;
                }).join('')
              }
            </div>
            <div class="svg-container keys-container" style="width: ${width}px; height: ${height}px;">
              ${
                // Key signatures around the circle
                showKeySignatures ? Array.from({length: 12}).map((_, i) => {
                  const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
                  const x = cx + (radius + 30) * Math.cos(angle) - 30;
                  const y = cy + (radius + 30) * Math.sin(angle) - 40;
                  const keySigFile = keySignatures[i];
                  return `
                    <div class="key-signature" style="left: ${x}px; top: ${y}px;" data-key-signature="${keySigFile}">
                      <embed
                        src="/music/assets/${keySigFile}.svg"
                        onload="const e = event.target; e.parentElement.replaceChild(e.getSVGDocument().documentElement.cloneNode(true), e);"
                      />
                    </div>
                  `;
                }).join('') : ''
              }
            </div>
            ${legend ? `<p class="legend">${legend}</p>` : ''}
            ${label ? `<p class="figure-label">${label}</p>` : ''}
          </div>
        `;

      }


    },

    // Dim the other groups of a circle when clicking a label of its legend, and undim them on a second click
    setInteractiveLegends() {
      for (const button of document.querySelectorAll('.circle-of-fifths .legend button')) {
        button.addEventListener('click', () => {
          const selected = button.getAttribute('aria-pressed') === 'false';
          for (const element of button.closest('.circle-of-fifths').querySelectorAll('[data-group]:not([data-group=""])')) {
            element.classList.toggle('dimmed', selected && element.dataset.group !== button.dataset.group);
            if (element.matches('button')) element.setAttribute('aria-pressed', selected && element === button);
          }
        });
      }
    },

    // Shrink the pianos and circles that are wider than the page
    fitFigures() {
      for (const figure of document.querySelectorAll('.piano, .circle-of-fifths')) {
        const { paddingLeft, paddingRight } = getComputedStyle(figure.parentElement);
        const available = figure.parentElement.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
        const zoom = Math.min(1, available / figure.dataset.width);
        figure.style.zoom = zoom;
        figure.style.setProperty('--figure-zoom', zoom);
      }
    },

    setSVGEmbeds() {
      const embeds = document.querySelectorAll('embed.svg-embed');
      for (const embed of embeds) {
        embed.addEventListener('load', event => {
          const e = event.target;
          const svg = e.getSVGDocument().documentElement;
          const node = svg.cloneNode(true);
          e.parentElement.replaceChild(node, e);
          node.style.margin = '0 20px';
        });
      }
    },
    
    addAlerts() {
      const alerts = ['note', 'warning', 'important', 'caution', 'tip'];
    
      const icons = {
        note: 'M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z',
        warning: 'M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
        important: 'M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm1.75-.25a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h6.5a.25.25 0 0 0 .25-.25v-9.5a.25.25 0 0 0-.25-.25Zm7 2.25v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
        caution: 'M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z',
        tip: 'M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z'
      }

      const titles = {
        note: 'Note',
        warning: 'Warning',
        important: 'Important',
        caution: 'Caution',
        tip: 'Usage'
      }
    
      const blockquotes = document.querySelectorAll('blockquote');
      for (const blockquote of blockquotes) {
        const text = blockquote.textContent.replace('\s/g', '');
    
        if (!text.includes('[!')) continue;
    
        for (const alert of alerts) {
          if (text.toLowerCase().includes(`[!${alert}]`)) {
            blockquote.classList.add('markdown-alert', `markdown-alert-${alert}`);
    
            const contents = blockquote.innerHTML.replace(/\[!.+?\]/i, '');
            blockquote.innerHTML = `
              <p class="markdown-alert-title">
                <svg class="octicon mr-2" class="markdown-alert-icon" viewBox="0 0 16 16" version="1.1" width="16" height="16" aria-hidden="true">
                  <path d="${icons[alert]}"></path>
                </svg>
                ${titles[alert]}
              </p>
              ${contents}
            `
          }
        }
      }
    },

    async createGlossary() {
      const glossaries = document.querySelectorAll('div.glossary');
      if (!glossaries.length) return;

      const data = await fetch('/music/data/glossary.json');
      const entries = await data.json();
      entries.sort((a, b) => a.name.localeCompare(b.name));

      // Group entries by starting letter
      const groups = {};
      for (const entry of entries) {
        const letter = entry.name[0].toUpperCase();
        (groups[letter] ??= []).push(entry);
      }

      const html = `
        <p>
          ${
            Object.keys(groups).map(letter => `<a href="#${slugify(letter)}">${letter}</a>`).join(' · ')
          }
        </p>
        <table>
          <thead>
            <tr><th>Term</th><th>Definition</th></tr>
          </thead>
          ${
            // One tbody per letter, so that row shading restarts with each letter
            Object.entries(groups).map(([letter, group]) => `
              <tbody>
                <tr><th colspan="2" id="${slugify(letter)}">${letter}</th></tr>
                ${
                  group.map(({ name, definition }) => `
                    <tr id="${slugify(name)}">
                      <td><strong>${name}</strong></td>
                      <td>${definition}</td>
                    </tr>
                  `).join('')
                }
              </tbody>
            `).join('')
          }
        </table>
      `;

      for (const glossary of glossaries) {
        glossary.innerHTML = html;
      }

      // MathJax may have typeset the page before the entries were inserted.
      // If it hasn't loaded yet, it will pick them up in its initial pass.
      if (window.MathJax?.startup?.promise) {
        await MathJax.startup.promise;
        await MathJax.typesetPromise([...glossaries]);
      }
    }
  }
})();


