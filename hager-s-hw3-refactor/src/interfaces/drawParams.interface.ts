import { NoteResult } from "./noteResult.interface";

export interface DrawParams {
  result: NoteResult;
  spectrum: Float32Array | null;
  running: boolean;
}