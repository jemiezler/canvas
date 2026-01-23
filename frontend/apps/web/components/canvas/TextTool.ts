import * as fabric from "fabric";
import { useEditorStore } from "@/stores/editor.store";

export function addTextAt(x: number, y: number) {
  const canvas = useEditorStore.getState().canvas;
  if (!canvas) return;

  const textbox = new fabric.Textbox("Type here", {
    left: x,
    top: y,
    fontSize: 32,
    fill: "#000",
    editable: true,
    width: 200,
  });

  canvas.add(textbox);
  canvas.setActiveObject(textbox);
  textbox.enterEditing();
  textbox.selectAll();
  canvas.renderAll();
}
