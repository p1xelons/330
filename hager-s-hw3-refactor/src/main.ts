import * as utils from "./utils";
import * as audio from "./audio";
import * as canvas from "./canvas";
import { DrawParams } from "./interfaces/drawParams.interface";
import { NoteResult } from "./interfaces/noteResult.interface";

let startButton: HTMLButtonElement;
let stopButton: HTMLButtonElement;
let statusEl: HTMLSpanElement;

const init = (): void => {
  const canvasElement = document.querySelector("canvas") as HTMLCanvasElement;
  startButton = document.querySelector("#start-button") as HTMLButtonElement;
  stopButton = document.querySelector("#stop-button") as HTMLButtonElement;
  statusEl = document.querySelector("#status") as HTMLSpanElement;
  const fsButton = document.querySelector("#fs-button") as HTMLButtonElement;

  canvas.setupCanvas(canvasElement);

  fsButton.onclick = () => utils.goFullscreen(canvasElement);

  startButton.onclick = async () => {
    try {
      await audio.start();
      startButton.disabled = true;
      stopButton.disabled = false;
      statusEl.textContent = "Listening. Sing, hum, or play a tone.";
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      statusEl.textContent = "Could not open the microphone: " + message;
    }
  };

  stopButton.onclick = () => {
    audio.stop();
    canvas.clear();
    startButton.disabled = false;
    stopButton.disabled = true;
    statusEl.textContent = "Stopped.";
  };

  loop();
};

const loop = (): void => {
  requestAnimationFrame(loop);
  const running = audio.isRunning();
  const result: NoteResult = running ? audio.detectNote() : { note: "No note", strength: -Infinity };
  const params: DrawParams = {
    result,
    spectrum: running ? audio.getSpectrum() : null,
    running
  };
  canvas.draw(params);
};

export { init };