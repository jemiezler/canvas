import { useEffect, RefObject } from "react";
import * as fabric from "fabric";
import { useEditorStore } from "@/stores/editor.store";
import { addTextAt } from "../TextTool";
import { CanvasHistory } from "../history.service";

interface UseCanvasEventsProps {
    fabricRef: RefObject<fabric.Canvas | null>;
    toolRef: RefObject<string>;
    historyRef: RefObject<CanvasHistory | null>;
}

export function useCanvasEvents({ fabricRef, toolRef, historyRef }: UseCanvasEventsProps) {
    useEffect(() => {
        const canvas = fabricRef.current;
        if (!canvas) return;

        let isDrawing = false;
        let rect: fabric.Object | null = null;
        let startX = 0;
        let startY = 0;

        let isPanning = false;
        let lastX = 0;
        let lastY = 0;

        const onMouseDown = (opt: fabric.TEvent) => {
            const tool = toolRef.current;
            const evt = opt.e as MouseEvent;
            const p = canvas.getScenePoint(opt.e);

            // 🖐 HAND TOOL (PAN)
            if (tool === "hand") {
                isPanning = true;
                lastX = evt.clientX;
                lastY = evt.clientY;
                canvas.defaultCursor = "grabbing";
                return;
            }

            // 🔤 TEXT TOOL
            if (tool === "text") {
                addTextAt(p.x, p.y);
                historyRef.current?.snapshot();
                useEditorStore.getState().setTool("select");

                return;
            }

            // ⬛ SHAPE TOOL
            if (tool === "shape") {
                if (isDrawing) return;

                isDrawing = true;
                startX = p.x;
                startY = p.y;

                const activeShape = useEditorStore.getState().activeShape;
                const commonProps = {
                    left: startX,
                    top: startY,
                    fill: "rgba(59,130,246,0.2)",
                    stroke: "#2563eb",
                    strokeWidth: 2,
                    selectable: false,
                    evented: false,
                };

                if (activeShape === 'circle') {
                    // @ts-ignore
                    rect = new fabric.Circle({
                        ...commonProps,
                        radius: 1,
                    });
                } else if (activeShape === 'triangle') {
                    // @ts-ignore
                    rect = new fabric.Triangle({
                        ...commonProps,
                        width: 1,
                        height: 1,
                    });
                } else {
                    rect = new fabric.Rect({
                        ...commonProps,
                        width: 1,
                        height: 1,
                    });
                }

                canvas.add(rect);
            }
        };

        const onMouseMove = (opt: fabric.TEvent) => {
            const evt = opt.e as MouseEvent;

            // 🖐 PAN MOVE
            if (isPanning) {
                const vpt = canvas.viewportTransform!;
                vpt[4] += evt.clientX - lastX;
                vpt[5] += evt.clientY - lastY;

                canvas.setViewportTransform(vpt);

                lastX = evt.clientX;
                lastY = evt.clientY;
                return;
            }

            // ⬛ SHAPE RESIZE
            if (!isDrawing || !rect) return;

            const p = canvas.getScenePoint(opt.e);

            const w = Math.abs(p.x - startX);
            const h = Math.abs(p.y - startY);

            rect.set({
                left: Math.min(startX, p.x),
                top: Math.min(startY, p.y),
            });

            if (rect instanceof fabric.Circle) {
                rect.set({ radius: Math.max(w, h) / 2 });
            } else {
                rect.set({ width: w, height: h });
            }

            rect.setCoords();
            canvas.requestRenderAll();
        };

        const onMouseUp = () => {
            // 🖐 END PAN
            if (isPanning) {
                isPanning = false;
                canvas.defaultCursor = "grab";
                return;
            }

            // ⬛ END SHAPE
            if (!isDrawing || !rect) return;

            rect.set({
                selectable: true,
                evented: true,
                opacity: 1,
            });

            canvas.setActiveObject(rect);

            rect = null;
            isDrawing = false;
            historyRef.current?.snapshot();
            useEditorStore.getState().setTool("select");
        };

        canvas.on("mouse:down", onMouseDown);
        canvas.on("mouse:move", onMouseMove);
        canvas.on("mouse:up", onMouseUp);

        return () => {
            canvas.off("mouse:down", onMouseDown);
            canvas.off("mouse:move", onMouseMove);
            canvas.off("mouse:up", onMouseUp);
        };
    }, [fabricRef.current]);
}
