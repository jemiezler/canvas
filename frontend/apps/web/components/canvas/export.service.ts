import { useEditorStore } from "@/stores/editor.store";
export function exportPNG(scale = 1) {
  const canvas = useEditorStore.getState().canvas;
  if (!canvas) return;

  const dataUrl = canvas.toDataURL({
    format: "png",
    multiplier: scale,
  });

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "design.png";
  link.click();
}
