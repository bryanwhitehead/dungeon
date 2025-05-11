// utils/OrganIntro.js
import * as Tone from 'tone';

export const playOrganIntro = async () => {
  await Tone.start();

  const synth = new Tone.PolySynth().toDestination();
  const reverb = new Tone.Reverb(5).toDestination();
  synth.connect(reverb);

  const now = Tone.now();
  let t = now;

  synth.triggerAttackRelease(['D4', 'A4'], '8n', t);      t += 0.4;
synth.triggerAttackRelease(['C4', 'G4'], '8n', t);      t += 0.4;
synth.triggerAttackRelease(['Bb3', 'F4'], '8n', t);     t += 0.4;
synth.triggerAttackRelease(['A3', 'E4'], '8n', t);      t += 0.4;

synth.triggerAttackRelease(['Ab3', 'Eb4'], '8n', t);    t += 0.4;
synth.triggerAttackRelease(['G3', 'D4'], '8n', t);      t += 0.4;
synth.triggerAttackRelease(['F3', 'C4'], '8n', t);      t += 0.4;
synth.triggerAttackRelease(['E3', 'B3'], '8n', t);      t += 0.4;

// Dissonant final build
synth.triggerAttackRelease(['F#3', 'C4'], '16n', t);    t += 0.3;
synth.triggerAttackRelease(['G3', 'Db4'], '16n', t);    t += 0.3;
synth.triggerAttackRelease(['D3', 'A3', 'D4'], '4n', t); // Final hit
};