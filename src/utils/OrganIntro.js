// utils/OrganIntro.js
import * as Tone from 'tone';

/**
 * A richer organ intro with multiple instruments: organ, bass, bell, and pluck synths,
 * plus reverb and rhythmic filter sweeps for depth and excitement.
 */
export const playOrganIntro = async () => {
  await Tone.start();

  // Main organ synth with sawtooth richness
  const organ = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'sawtooth' },
    envelope: { attack: 0.3, decay: 0.3, sustain: 0.7, release: 1 }
  });

  // Bass synth for foundation
  const bass = new Tone.Synth({
    oscillator: { type: 'square' },
    envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 1 }
  });

  // Bell-ish accent synth playing a simple countermelody
  const bell = new Tone.FMSynth({
    modulationIndex: 12,
    harmonicity: 3,
    oscillator: { type: 'sine' },
    envelope: { attack: 0.01, decay: 0.2, sustain: 0.3, release: 1 }
  });

  // Plucked synth for melodic arpeggios
  const pluck = new Tone.PluckSynth({
    attackNoise: 1,
    dampening: 4000,
    resonance: 0.8
  });

  // Global reverb
  const reverb = new Tone.Reverb({ decay: 6, wet: 0.4 });
  organ.connect(reverb);
  bass.connect(reverb);
  bell.connect(reverb);
  pluck.connect(reverb);

  // Rhythmic filter on the organ for movement
  const autoFilter = new Tone.AutoFilter({
    frequency: '4n', baseFrequency: 200,
    octaves: 2.6, filter: { type: 'lowpass', rolloff: -12 }, wet: 0.3
  }).start();
  organ.connect(autoFilter);

  // Send all reverb & filter to destination
  reverb.toDestination();
  autoFilter.toDestination();
  bass.toDestination();
  bell.toDestination();
  pluck.toDestination();

  const now = Tone.now();
  let t = now;

  // Chord progression for organ (arpeggiated)
  const chords = [
    ['D4', 'A4', 'F#4'], ['C4', 'G4', 'E4'], ['Bb3', 'F4', 'D4'], ['A3', 'E4', 'C4'],
    ['Ab3', 'Eb4', 'C4'], ['G3', 'D4', 'B3'], ['F3', 'C4', 'A3'], ['E3', 'B3', 'G3'],
  ];

  chords.forEach((chord, i) => {
    // Arpeggio on organ
    chord.forEach((note, j) => {
      organ.triggerAttackRelease(note, '8n', t + i * 0.5 + j * 0.125);
    });

    // Bell countermelody: play the third then the fifth
    bell.triggerAttackRelease(chord[1], '16n', t + i * 0.5 + 0.25);
    bell.triggerAttackRelease(chord[2], '16n', t + i * 0.5 + 0.375);

    // Pluck a reinforcing tone (root) slightly after
    pluck.triggerAttackRelease(chord[0], '8n', t + i * 0.5 + 0.125);
  });
  t += chords.length * 0.5;

  // Bass line under progression
  const bassNotes = ['D2', 'C2', 'Bb1', 'A1', 'Ab1', 'G1', 'F1', 'E1'];
  bassNotes.forEach((note, i) => {
    bass.triggerAttackRelease(note, '2n', now + i * 0.5);
  });

  // Build to a powerful final hit
  autoFilter.wet.rampTo(0.7, 1);
  reverb.wet.rampTo(0.6, 1);
  organ.triggerAttackRelease(['D3', 'A3', 'D4', 'F4'], '2n', t);
};