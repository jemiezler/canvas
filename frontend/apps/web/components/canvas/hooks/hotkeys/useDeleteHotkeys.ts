import { useEffect } from "react";
import * as fabric from "fabric";

interface UseDeleteHotkeysProps {
    fabricRef: React.RefObject<fabric.Canvas | null>;
}

export function useDeleteHotkeys({ fabricRef }: UseDeleteHotkeysProps) {
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            const canvas = fabricRef.current;
            if (!canvas) return;

            // Delete or Backspace
            if (e.key === "Delete" || e.key === "Backspace") {
                const activeObjects = canvas.getActiveObjects();

                // If text is being edited, don't delete
                const activeObject = canvas.getActiveObject();
                // @ts-ignore - access private/protected property or type assertion if needed
                if (activeObject && (activeObject.isEditing || activeObject.type === 'i-text' && (activeObject as any).isEditing)) {
                    return;
                }

                if (activeObjects.length) {
                    canvas.discardActiveObject();
                    activeObjects.forEach((obj) => {
                        canvas.remove(obj);
                    });
                    canvas.requestRenderAll();
                }
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [fabricRef.current]);
}
