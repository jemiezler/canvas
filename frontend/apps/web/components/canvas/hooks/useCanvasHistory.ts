import { useEffect, useRef } from "react";
import * as fabric from "fabric";
import { CanvasHistory } from "../history.service";

export function useCanvasHistory({
    fabricRef,
}: {
    fabricRef: React.RefObject<fabric.Canvas | null>;
}) {
    const historyRef = useRef<CanvasHistory | null>(null);

    useEffect(() => {
        const canvas = fabricRef.current;
        if (!canvas) return;

        const history = new CanvasHistory(canvas);
        historyRef.current = history;

        const detach = history.attach();

        return () => {
            detach();
            historyRef.current = null;
        };
    }, [fabricRef.current]); // ❗ important

    return historyRef;
}
