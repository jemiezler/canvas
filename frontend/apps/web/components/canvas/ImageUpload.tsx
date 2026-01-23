import { ChangeEvent } from "react";
import * as fabric from "fabric";

import { useEditorStore } from "@/stores/editor.store";
export default function ImageUpload({ className }: { className?: string }) {
  const canvas = useEditorStore((s) => s.canvas);

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (!canvas || !e.target.files?.[0]) return;

    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      interface ImageTransformOptions {
        left: number;
        top: number;
        scaleX: number;
        scaleY: number;
      }

      fabric.FabricImage.fromURL(reader.result as string).then((img: fabric.FabricImage) => {
        const options: ImageTransformOptions = {
          left: 100,
          top: 100,
          scaleX: 0.5,
          scaleY: 0.5,
        };

        img.set(options);

        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
      });
    };

    reader.readAsDataURL(file);
  };

  return <input type="file" accept="image/*" onChange={handleUpload} className={className} />;
}
