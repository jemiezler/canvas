import { Upload } from "lucide-react";
import ImageUpload from "@/components/canvas/ImageUpload";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@workspace/ui/components/dialog";

type UploadModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function UploadModal({ isOpen, onClose }: UploadModalProps) {
    const onOpenChange = (open: boolean) => {
        if (!open) {
            onClose();
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="fixed left-[50%] top-auto bottom-[90px] translate-x-[-50%] translate-y-0 w-full max-w-[500px] border border-slate-200 bg-white p-6 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-bottom-2 data-[state=open]:slide-in-from-bottom-2 rounded-xl sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Upload Image</DialogTitle>
                </DialogHeader>

                <div className="py-6">
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center gap-4 hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer group relative">
                        <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition-colors">
                            <Upload className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-medium text-slate-700">Click to upload</p>
                            <p className="text-xs text-slate-500">SVG, PNG, JPG or GIF</p>
                        </div>
                        <div className="absolute inset-0 cursor-pointer">
                            <ImageUpload className="w-full h-full opacity-0 cursor-pointer" />
                        </div>
                    </div>

                    <div className="mt-4 text-center">
                        <p className="text-xs text-slate-500">Images will be added to the canvas center</p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
