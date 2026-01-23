import { useEffect } from "react";
import { CanvasHistory } from "../../history.service";

export function useHistoryHotkeys({
    historyRef,
}: {
    historyRef: React.RefObject<CanvasHistory | null>;
}) {
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            const history = historyRef.current;
            if (!history) return;

            const isCtrl = e.ctrlKey || e.metaKey;

            if (isCtrl && e.code === "KeyZ") {
                e.preventDefault();
                if (e.shiftKey) {
                    history.redo();
                } else {
                    history.undo();
                }
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [historyRef]);
}
