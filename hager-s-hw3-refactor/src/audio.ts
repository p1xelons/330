// mic input + note detection
import { AudioDefaults } from "./enums/audio-defaults.enum";
import { NoteResult } from "./interfaces/noteResult.interface";

let audioCtx: AudioContext | undefined;
let analyserNode: AnalyserNode | null = null;
let sourceNode: MediaStreamAudioSourceNode | null = null;
let stream: MediaStream | null = null;
let magnitudes: Float32Array<ArrayBuffer> = new Float32Array(0); // dB values

const NOTE_NAMES: string[] = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

const start = async (): Promise<void> => {
  audioCtx = audioCtx ?? new AudioContext();
  if (audioCtx.state === "suspended") await audioCtx.resume();

  // turn off browser voice processing
  stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
  });
  // set notes up
  sourceNode = audioCtx.createMediaStreamSource(stream);
  analyserNode = audioCtx.createAnalyser();
  analyserNode.fftSize = AudioDefaults.fftSize;
  analyserNode.smoothingTimeConstant = 0.6;
  magnitudes = new Float32Array(analyserNode.frequencyBinCount);
  sourceNode.connect(analyserNode);
};

const stop = (): void => {
  if (stream) stream.getTracks().forEach(t => t.stop());
  if (sourceNode) sourceNode.disconnect();
  stream = null;
  sourceNode = null;
  analyserNode = null;
};

const isRunning = (): boolean => analyserNode !== null;

// returns {note, strength}
const detectNote = (): NoteResult => {
  if (!analyserNode || !audioCtx) return { note: "No note", strength: -Infinity };
  analyserNode.getFloatFrequencyData(magnitudes);

// skip 0
  let bestIndex = 1;
  for (let i = 2; i < magnitudes.length; i++) {
    if (magnitudes[i] > magnitudes[bestIndex]) bestIndex = i;
  }
  const strength = magnitudes[bestIndex];
  if (strength < AudioDefaults.minStrength) return { note: "No note", strength };

  const frequency = bestIndex * audioCtx.sampleRate / AudioDefaults.fftSize;
  const noteNumber = Math.round(69 + 12 * Math.log2(frequency / 440));
  const pitchClass = ((noteNumber % 12) + 12) % 12;
  const octave = Math.floor(noteNumber / 12) - 1;
  return { note: NOTE_NAMES[pitchClass] + octave, strength, pitchClass, frequency };
};

// dB spectrum (read-only use) for the bars
const getSpectrum = (): Float32Array => magnitudes;

export { start, stop, isRunning, detectNote, getSpectrum };