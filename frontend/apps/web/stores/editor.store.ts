import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import * as fabric from "fabric";

type EditorState = {
  canvas: fabric.Canvas | null;
  activeTool: EditorTool;
  activeShape: ShapeType;
  setCanvas: (canvas: fabric.Canvas) => void;
  setTool: (tool: EditorTool) => void;
  setShape: (shape: ShapeType) => void;
};

export const useEditorStore = create<EditorState>()(
  subscribeWithSelector((set) => ({
    canvas: null,
    activeTool: "select",
    activeShape: "rect",
    setCanvas: (canvas) => set({ canvas }),
    setTool: (tool) => set({ activeTool: tool }),
    setShape: (shape) => set({ activeShape: shape, activeTool: "shape" }),
  }))
);
