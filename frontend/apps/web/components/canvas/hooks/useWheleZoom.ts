import { RefObject, useEffect } from "react";
import * as fabric from "fabric";

const ZOOM_STEP = 0.001;
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 5;

interface UseCanvasEventsProps {
    fabricRef: RefObject<fabric.Canvas | null>;
}

export function useWheleZoom({ fabricRef }: UseCanvasEventsProps) {
    useEffect(() => {
        const canvas = fabricRef.current;
        if (!canvas) return;

        const onWheel = (opt: fabric.TEvent) => {
            const e = opt.e as WheelEvent;

            // Only zoom when CTRL is pressed
            if (!e.ctrlKey) return;

            e.preventDefault();
            e.stopPropagation();

            let zoom = canvas.getZoom();
            zoom *= 1 - e.deltaY * ZOOM_STEP;
            zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));

            const point = new fabric.Point(e.offsetX, e.offsetY);
            canvas.zoomToPoint(point, zoom);
            canvas.requestRenderAll();
        };

        canvas.on("mouse:wheel", onWheel);

        return () => {
            canvas.off("mouse:wheel", onWheel);
        };
    }, [fabricRef.current]);

}