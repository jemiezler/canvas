import * as fabric from "fabric";

export class CanvasHistory {
    private undoStack: string[] = [];
    private redoStack: string[] = [];
    private canvas: fabric.Canvas;
    private restoring = false;

    constructor(canvas: fabric.Canvas) {
        this.canvas = canvas;
        this.pushState(); // initial
    }

    private pushState() {
        if (this.restoring) return;
        const json = JSON.stringify(this.canvas.toJSON());
        this.undoStack.push(json);
        this.redoStack.length = 0;
    }

    attach() {
        const save = () => this.pushState();

        // ✅ ONLY final states
        this.canvas.on("object:modified", save);
        this.canvas.on("object:removed", save);

        return () => {
            this.canvas.off("object:modified", save);
            this.canvas.off("object:removed", save);
        };
    }

    snapshot() {
        this.pushState();
    }

    undo() {
        if (this.undoStack.length < 2) return;

        const current = this.undoStack.pop();
        if (!current) return;

        const previous = this.undoStack[this.undoStack.length - 1];
        if (!previous) return;

        this.redoStack.push(current);
        this.restore(previous);
    }

    redo() {
        const next = this.redoStack.pop();
        if (!next) return;

        this.undoStack.push(next);
        this.restore(next);
    }

    private async restore(json: string) {
        this.restoring = true;
        try {
            await this.canvas.loadFromJSON(JSON.parse(json));
            this.canvas.requestRenderAll();
        } finally {
            this.restoring = false;
        }
    }
}
