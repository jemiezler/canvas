import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import * as fabric from "fabric";

export type EditorTool = "select" | "shape" | "text" | "image" | "hand";

type EditorState = {
  canvas: fabric.Canvas | null;
  activeTool: EditorTool;
  setCanvas: (canvas: fabric.Canvas) => void;
  setTool: (tool: EditorTool) => void;
};

export const useEditorStore = create<EditorState>()(
  subscribeWithSelector((set) => ({
    canvas: null,
    activeTool: "select",
    setCanvas: (canvas) => set({ canvas }),
    setTool: (tool) => set({ activeTool: tool }),
  }))
);
