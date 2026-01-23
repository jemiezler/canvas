import { useRef } from "react";
import * as fabric from "fabric";
import { useCanvasInit } from "./hooks/useCanvasInit";
import { useCanvasResize } from "./hooks/useCanvasResize";
import { useCanvasCursor } from "./hooks/useCanvasCursor";
import { useCanvasEvents } from "./hooks/useCanvasEvents";
import { useToolRef } from "./hooks/useToolRef";
import { useWheleZoom } from "./hooks/useWheleZoom";
import { useCanvasHistory } from "./hooks/useCanvasHistory";
import { useHistoryHotkeys } from "./hooks/hotkeys/useHistoryHotkeys";
import { useDeleteHotkeys } from "./hooks/hotkeys/useDeleteHotkeys";

type CanvasStageProps = {
  width: number;
  height: number;
  onReady?: (canvas: fabric.Canvas) => void;
};
export default function CanvasStage({
  width,
  height,
  onReady,
}: CanvasStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 1. Tool Ref
  const toolRef = useToolRef();

  // 2. Init Canvas
  const fabricRef = useCanvasInit({
    canvasRef,
    width,
    height,
    onReady,
  });

  const historyRef = useCanvasHistory({ fabricRef });
  useHistoryHotkeys({ historyRef });
  useDeleteHotkeys({ fabricRef });

  // 3. Resize
  useCanvasResize({
    fabricRef,
    width,
    height,
  });

  // 4. Cursor
  useCanvasCursor({
    fabricRef,
    toolRef,
  });

  // 5. Events
  useCanvasEvents({
    fabricRef,
    toolRef,
    historyRef,
  });

  // 6. Zoom
  useWheleZoom({
    fabricRef,
  });

  return (
    <div className="bg-slate-200 p-4 rounded-lg">
      <canvas ref={canvasRef} />
    </div>
  );
}
