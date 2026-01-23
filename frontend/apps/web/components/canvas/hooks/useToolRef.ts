import { useEffect, useRef } from "react";
import { useEditorStore } from "@/stores/editor.store";

export function useToolRef() {
    const toolRef = useRef(useEditorStore.getState().activeTool);

    useEffect(() => {
        return useEditorStore.subscribe(
            (s) => s.activeTool,
            (tool) => {
                toolRef.current = tool;
            }
        );
    }, []);

    return toolRef;
}
