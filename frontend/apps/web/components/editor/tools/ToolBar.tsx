"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Button } from "@workspace/ui/components/button";
import {
  ChevronDown,
  Circle as CircleIcon,
  Triangle as TriangleIcon,
  Download,
  Hand,
  Image,
  MousePointer2,
  Square,
  Type,
} from "lucide-react";
import { useEditorStore } from "@/stores/editor.store";
import "./toolbar.css";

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
  const activeShape = useEditorStore((s) => s.activeShape);
  const setTool = useEditorStore((s) => s.setTool);
  const setShape = useEditorStore((s) => s.setShape);


  const isActive = (tool: EditorTool) =>
    activeTool === tool ? "bg-slate-100" : "";

  return (
    <div className="flex items-center h-12 px-2 bg-white rounded-2xl shadow-sm border border-slate-200 relative">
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
        </Button>

        {/* Shape Tool */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={`hover:bg-slate-100 flex items-center gap-1 px-2 w-auto ${isActive(
                "shape"
              )}`}
              onClick={() => {
                setTool("shape");
                onAddShape?.();
              }}
            >
              {activeShape === 'circle' ? <CircleIcon className="h-4 w-4 text-slate-700" /> :
                activeShape === 'triangle' ? <TriangleIcon className="h-4 w-4 text-slate-700" /> :
                  <Square className="h-4 w-4 text-slate-700" />}
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="center" sideOffset={10}>
            <DropdownMenuItem onClick={() => setShape("rect")}>
              <Square className="h-4 w-4 mr-2" /> Rectangle
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setShape("circle")}>
              <CircleIcon className="h-4 w-4 mr-2" /> Circle
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setShape("triangle")}>
              <TriangleIcon className="h-4 w-4 mr-2" /> Triangle
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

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

        {/* Image Tool (Trigger Modal) */}
        <Button
          onClick={() => {
            // Logic for modal would go here or parent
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
