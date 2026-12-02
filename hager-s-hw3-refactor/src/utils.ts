import { ColorStop } from "./interfaces/colorStop.interface";

const makeColor = (red: number, green: number, blue: number, alpha: number = 1): string =>
  `rgba(${red},${green},${blue},${alpha})`;

const getRandom = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

const getLinearGradient = (
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  colorStops: ColorStop[]
): CanvasGradient => {
  const lg = ctx.createLinearGradient(startX, startY, endX, endY);
  for (const stop of colorStops) {
    lg.addColorStop(stop.percent, stop.color);
  }
  return lg;
};

const goFullscreen = (element: HTMLElement): void => {
  if (element.requestFullscreen) element.requestFullscreen();
};

export { makeColor, getRandom, getLinearGradient, goFullscreen };