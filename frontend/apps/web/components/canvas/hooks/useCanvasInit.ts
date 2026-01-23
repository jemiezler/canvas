import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";

interface UseCanvasInitProps {
    canvasRef: React.RefObject<HTMLCanvasElement | null>;
    width: number;
    height: number;
    onReady?: (canvas: fabric.Canvas) => void;
}

export function useCanvasInit({
    canvasRef,
    width,
    height,
    onReady,
}: UseCanvasInitProps) {
    const fabricRef = useRef<fabric.Canvas | null>(null);
    const [, setCanvas] = useState<fabric.Canvas | null>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const canvas = new fabric.Canvas(canvasRef.current, {
            width,
            height,
            backgroundColor: "#ffffff",
            preserveObjectStacking: true,
            selection: true,
        });

        fabricRef.current = canvas;
        setCanvas(canvas); // Trigger re-render

        if (onReady) onReady(canvas);

        return () => {
            canvas.dispose();
            fabricRef.current = null;
        };
    }, []);

    return fabricRef;
}
