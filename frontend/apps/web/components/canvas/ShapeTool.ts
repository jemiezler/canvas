import * as fabric from "fabric";

export function createRect(x: number, y: number) {
    return new fabric.Rect({
        left: x,
        top: y,
        width: 1,
        height: 1,
        fill: "#3b82f6",
        opacity: 0.2,
        stroke: "#2563eb",
        strokeWidth: 2,
        selectable: false,
        evented: false,
    });
}
