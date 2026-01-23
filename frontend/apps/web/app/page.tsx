"use client";

import { useState } from "react";
import CanvasStage from "@/components/canvas/CanvasStage";
import { exportPNG } from "@/components/canvas/export.service";
import ToolBar from "@/components/editor/tools/ToolBar";
import { useEditorStore } from "@/stores/editor.store";
import UploadModal from "@/components/editor/modals/UploadModal";

export default function Page() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  return (
    <main className="relative h-screen w-screen bg-slate-100 overflow-hidden">
      {/* Canvas */}
      <div className="absolute inset-0 flex items-center justify-center">
        <CanvasStage
          width={1200}
          height={800}
          onReady={(canvas) =>
            useEditorStore.getState().setCanvas(canvas)
          }
        />
      </div>

      {/* Floating Bottom Toolbar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <ToolBar
          onExport={() => exportPNG(2)}
          onAddImage={() => setIsUploadOpen(true)}
        />
      </div>

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
      />
    </main>
  );
}
