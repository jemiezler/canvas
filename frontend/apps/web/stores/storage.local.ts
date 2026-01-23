import { useEditorStore } from "@/stores/editor.store";
const KEY = "canva-mvp-design";

export function saveDesign() {
  const canvas = useEditorStore.getState().canvas;
  if (!canvas) return;

  const json = canvas.toJSON();
  localStorage.setItem(KEY, JSON.stringify(json));
}

export function loadDesign() {
  const canvas = useEditorStore.getState().canvas;
  if (!canvas) return;

  const raw = localStorage.getItem(KEY);
  if (!raw) return;

  canvas.loadFromJSON(JSON.parse(raw), () => {
    canvas.renderAll();
  });
}
