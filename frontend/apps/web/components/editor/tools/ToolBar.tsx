"use client";

import { Button } from "@workspace/ui/components/button";
import {
  ChevronDown,
  Download,
  Hand,
  Image,
  MousePointer2,
  Square,
  Type,
} from "lucide-react";
import { useEditorStore } from "@/stores/editor.store";
import "./toolbar.css";

/**
 * Editor tool types
 */
type EditorTool = "select" | "shape" | "text" | "image" | "hand";

type ToolBarProps = {
  onAddText?: () => void;
  onAddShape?: () => void;
  onAddImage?: () => void;
  onExport?: () => void;
};

export default function ToolBar({
  onAddText,
  onAddShape,
  onAddImage,
  onExport,
}: ToolBarProps) {
  const activeTool = useEditorStore((s) => s.activeTool);
  const setTool = useEditorStore((s) => s.setTool);

  const isActive = (tool: EditorTool) =>
    activeTool === tool ? "bg-slate-100" : "";

  return (
    <div className="flex items-center h-12 px-2 bg-white rounded-2xl shadow-sm border border-slate-200">
      {/* LEFT TOOL GROUP */}
      <div className="flex items-center gap-1">
        {/* Select Tool */}
        <Button
          onClick={() => {
            setTool("select");
          }}
          variant="ghost"
          size="icon"
          className={`hover:bg-slate-100 flex items-center gap-1 px-2 w-auto ${isActive(
            "select"
          )}`}
        >
          <MousePointer2 className="h-4 w-4 text-slate-700" />
          <ChevronDown className="h-3 w-3 text-slate-500 ml-1 opacity-0 group-hover:opacity-100 transition-opacity absolute -right-1" />
        </Button>

        {/* Shape Tool */}
        <Button
          onClick={() => {
            setTool("shape");
            onAddShape?.();
          }}
          variant="ghost"
          size="icon"
          className={`hover:bg-slate-100 flex items-center gap-1 px-2 w-auto ${isActive(
            "shape"
          )}`}
        >
          <Square className="h-4 w-4 text-slate-700" />
          <ChevronDown className="h-3 w-3 text-slate-400" />
        </Button>

        {/* Text Tool */}
        <Button
          onClick={() => {
            setTool("text");
            onAddText?.();
          }}
          variant="ghost"
          size="icon"
          className={`hover:bg-slate-100 ${isActive("text")}`}
        >
          <Type className="h-4 w-4 text-slate-700" />
        </Button>

        {/* Image Tool */}
        <Button
          onClick={() => {
            setTool("image");
            onAddImage?.();
          }}
          variant="ghost"
          size="icon"
          className={`hover:bg-slate-100 flex items-center gap-1 px-2 w-auto ${isActive(
            "image"
          )}`}
        >
          <Image className="h-4 w-4 text-slate-700" />
          <ChevronDown className="h-3 w-3 text-slate-400" />
        </Button>
      </div>

      <div className="w-px h-6 bg-slate-200 mx-2" />

      {/* PAN / HAND TOOL */}
      <div className="flex items-center gap-1">
        <Button
          onClick={() => setTool("hand")}
          variant="ghost"
          size="icon"
          className={`hover:bg-slate-100 ${isActive("hand")}`}
        >
          <Hand className="h-4 w-4 text-slate-700" />
        </Button>
      </div>

      <div className="w-px h-6 bg-slate-200 mx-2" />

      {/* EXPORT */}
      <div className="flex items-center gap-1">
        <Button
          onClick={onExport}
          variant="ghost"
          className="gap-2 text-slate-700 hover:bg-slate-100"
        >
          <Download className="h-4 w-4" />
          <span className="text-xs font-medium">Export</span>
        </Button>
      </div>
    </div>
  );
}
