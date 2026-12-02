import * as utils from "./utils";
import { DrawParams } from "./interfaces/drawParams.interface";

interface Echo {
  text: string;
  hue: number;
  x: number;
  y: number;
  age: number;
}

let ctx: CanvasRenderingContext2D;
let canvasWidth: number;
let canvasHeight: number;
let gradient: CanvasGradient;
let echoes: Echo[] = [];
let lastNote: string = "No note";

const BAR_COUNT = 64;

const setupCanvas = (canvasElement: HTMLCanvasElement): void => {
  ctx = canvasElement.getContext("2d") as CanvasRenderingContext2D;
  canvasWidth = canvasElement.width;
  canvasHeight = canvasElement.height;
  gradient = utils.getLinearGradient(ctx, 0, 0, 0, canvasHeight, [
    { percent: 0, color: "#59be4a" },
    { percent: 0.25, color: "#348e3c" },
    { percent: 0.5, color: "#1a5b14" },
    { percent: 0.75, color: "#0c2f0a" },
    { percent: 1, color: "#050e10" }
  ]);
  clear();
};

const draw = (params: DrawParams): void => {
  const { result, spectrum, running } = params;
  const hasNote = running && result.note !== "No note";
  const hue = (result.pitchClass ?? 0) * 30; // 12 pitch classes around the colour wheel

  // background
  ctx.save();
  ctx.fillStyle = gradient;
  ctx.globalAlpha = 0.35;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  ctx.restore();

  // bars along the bottom
  if (running && spectrum && spectrum.length > BAR_COUNT) {
    const barWidth = canvasWidth / BAR_COUNT;
    ctx.save();
    ctx.fillStyle = utils.makeColor(255, 255, 255, 0.5);
    for (let i = 0; i < BAR_COUNT; i++) {
      // spectrum is in dB (about -100 to -30), turn it into 0..1
      const level = Math.max(0, Math.min(1, (spectrum[i + 1] + 100) / 70));
      const barHeight = level * canvasHeight * 0.4;
      ctx.fillRect(i * barWidth, canvasHeight - barHeight, barWidth - 2, barHeight);
    }
    ctx.restore();
  }

  // echoes for note changes
  if (hasNote && result.note !== lastNote) {
    echoes.push({
      text: result.note,
      hue,
      x: utils.getRandom(canvasWidth * 0.2, canvasWidth * 0.8),
      y: canvasHeight * 0.7,
      age: 0
    });
  }
  lastNote = hasNote ? result.note : "No note";

  // fade out and upwards
  ctx.save();
  ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  for (let i = echoes.length - 1; i >= 0; i--) {
    const e = echoes[i];
    e.age++;
    if (e.age > 90) { echoes.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(e.x, e.y - e.age * 3);
    ctx.globalAlpha = 1 - e.age / 90;
    ctx.fillStyle = `hsl(${e.hue},90%,70%)`;
    ctx.fillText(e.text, 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // center text
  ctx.save();
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (!running) {
    ctx.globalAlpha = 0.6;
    ctx.font = "24px sans-serif";
    ctx.fillText("Press Start", canvasWidth / 2, canvasHeight / 2);
  } else if (hasNote) {
    ctx.fillStyle = `hsl(${hue},90%,70%)`;
    ctx.font = "bold 90px sans-serif";
    ctx.fillText(result.note, canvasWidth / 2, canvasHeight / 2);
  } else {
    ctx.globalAlpha = 0.4;
    ctx.font = "28px sans-serif";
    ctx.fillText("listening...", canvasWidth / 2, canvasHeight / 2);
  }
  ctx.restore();
};

const clear = (): void => {
  echoes = [];
  lastNote = "No note";
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
};

export { setupCanvas, draw, clear };