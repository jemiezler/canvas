import { useEffect } from "react";
import * as fabric from "fabric";

interface UseCanvasResizeProps {
    fabricRef: React.RefObject<fabric.Canvas | null>;
    width: number;
    height: number;
}

export function useCanvasResize({ fabricRef, width, height }: UseCanvasResizeProps) {
    useEffect(() => {
        const canvas = fabricRef.current;
        if (!canvas) return;

        canvas.setDimensions({ width, height });
        canvas.requestRenderAll();
    }, [width, height, fabricRef.current]);
}
