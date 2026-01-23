import { useEffect, RefObject } from "react";
import * as fabric from "fabric";
import { useEditorStore } from "@/stores/editor.store";

interface UseCanvasCursorProps {
    fabricRef: React.RefObject<fabric.Canvas | null>;
    toolRef: RefObject<string>;
}

export function useCanvasCursor({ fabricRef, toolRef }: UseCanvasCursorProps) {
    const activeTool = useEditorStore((s) => s.activeTool);

    useEffect(() => {
        const canvas = fabricRef.current;
        if (!canvas) return;

        const tool = activeTool;

        canvas.defaultCursor =
            tool === "text"
                ? "text"
                : tool === "shape"
                    ? "crosshair"
                    : tool === "hand"
                        ? "grab"
                        : "default";

        canvas.selection = tool === "select";
        canvas.forEachObject((o) => (o.selectable = tool === "select"));
        canvas.requestRenderAll();
    }, [activeTool, fabricRef.current]); // Depends on the store value
}
