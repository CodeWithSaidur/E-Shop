"use client";

import { useTransition, useRef, useState, useEffect } from "react";
import { createProductAction, updateProductAction } from "@/presentation/actions/productActions";
import { useRouter } from "next/navigation";
import { Camera, Upload, X, Check, Image as ImageIcon, Loader2 } from "lucide-react";
import { processImage, cropToSquare } from "@/lib/image-utils";

interface ProductFormProps {
    initialData?: {
        id: string;
        name: string;
        description: string;
        price: number;
        image?: string;
    };
}

export const ProductForm = ({ initialData }: ProductFormProps) => {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(initialData?.image || null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [uploading, setUploading] = useState(false);

    const startCamera = async () => {
        try {
            const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
            setStream(s);
            if (videoRef.current) {
                videoRef.current.srcObject = s;
            }
            setIsCameraOpen(true);
        } catch (err) {
            alert("Could not access camera");
        }
    };

    const stopCamera = () => {
        stream?.getTracks().forEach(track => track.stop());
        setStream(null);
        setIsCameraOpen(false);
    };

    const capturePhoto = async () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;

            if (video.videoWidth === 0) return;

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.drawImage(video, 0, 0);
                const dataUrl = canvas.toDataURL("image/jpeg");
                const squared = await cropToSquare(dataUrl);
                setCapturedImage(squared);
            }
            stopCamera();
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUploading(true);
            try {
                const processed = await processImage(file);
                const squared = await cropToSquare(processed);
                setCapturedImage(squared);
            } catch (err) {
                alert("Failed to process image");
            } finally {
                setUploading(false);
            }
        }
    };

    const clientAction = async (formData: FormData) => {
        setUploading(true);

        if (capturedImage && capturedImage.startsWith("data:image")) {
            formData.set("image", capturedImage);
        }

        startTransition(async () => {
            try {
                if (initialData) {
                    await updateProductAction(initialData.id, formData);
                } else {
                    await createProductAction(formData);
                }
                router.push("/dashboard");
                router.refresh();
            } catch (err) {
                alert("Action failed: " + (err as Error).message);
            } finally {
                setUploading(false);
            }
        });
    };

    return (
        <form action={clientAction} className="space-y-8 bg-white p-2 rounded-xl">
            {/* Name Input */}
            <div className="space-y-2">
                <label className="text-sm font-black text-gray-900 uppercase tracking-tight">Product Name</label>
                <input
                    name="name"
                    type="text"
                    required
                    defaultValue={initialData?.name}
                    className="w-full px-4 py-4 rounded-xl border-2 border-gray-100 focus:border-brand-accent focus:ring-4 focus:ring-brand-light/20 outline-none transition-all font-bold text-gray-950 placeholder:text-gray-300"
                    placeholder="Enter product title..."
                />
            </div>

            {/* Description Input */}
            <div className="space-y-2">
                <label className="text-sm font-black text-gray-900 uppercase tracking-tight">Description</label>
                <textarea
                    name="description"
                    required
                    rows={4}
                    defaultValue={initialData?.description}
                    className="w-full px-4 py-4 rounded-xl border-2 border-gray-100 focus:border-brand-accent focus:ring-4 focus:ring-brand-light/20 outline-none transition-all font-bold text-gray-950 placeholder:text-gray-300 resize-none"
                    placeholder="Tell buyers about this item..."
                />
            </div>

            {/* Price Input */}
            <div className="space-y-2">
                <label className="text-sm font-black text-gray-900 uppercase tracking-tight">Price ($)</label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-gray-400">$</span>
                    <input
                        name="price"
                        type="number"
                        step="0.01"
                        required
                        defaultValue={initialData?.price}
                        className="w-full pl-8 pr-4 py-4 rounded-xl border-2 border-gray-100 focus:border-brand-accent focus:ring-4 focus:ring-brand-light/20 outline-none transition-all font-black text-lg text-gray-950"
                        placeholder="0.00"
                    />
                </div>
            </div>

            {/* Camera / Image Section */}
            <div className="space-y-4">
                <label className="text-sm font-black text-gray-900 uppercase tracking-tight text-center block">Visual Identity</label>

                <div className="relative group aspect-square max-w-sm mx-auto rounded-[32px] border-4 border-dashed border-gray-100 bg-gray-50 flex flex-col items-center justify-center overflow-hidden transition-all hover:border-brand-base">
                    {isCameraOpen ? (
                        <div className="absolute inset-0 z-10 bg-black">
                            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
                                <button
                                    type="button"
                                    onClick={capturePhoto}
                                    className="bg-brand-accent text-white p-4 rounded-full shadow-lg hover:scale-110 transition active:scale-95"
                                >
                                    <Camera size={24} />
                                </button>
                                <button
                                    type="button"
                                    onClick={stopCamera}
                                    className="bg-gray-800 text-white p-4 rounded-full shadow-lg"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>
                    ) : capturedImage ? (
                        <div className="absolute inset-0">
                            <img src={capturedImage} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => setCapturedImage(null)}
                                    className="bg-red-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-6">
                            <button
                                type="button"
                                onClick={startCamera}
                                className="flex flex-col items-center gap-2 text-gray-400 hover:text-brand-accent transition-all"
                            >
                                <div className="p-6 bg-white rounded-full shadow-sm group-hover:shadow-md transition">
                                    <Camera size={40} />
                                </div>
                                <span className="font-bold text-xs uppercase tracking-widest">Open Lens</span>
                            </button>

                            <div className="flex items-center gap-4 w-full px-8">
                                <div className="h-px bg-gray-200 flex-1" />
                                <span className="text-[10px] font-black text-gray-300 uppercase">OR</span>
                                <div className="h-px bg-gray-200 flex-1" />
                            </div>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex items-center gap-2 text-brand-deep font-black text-xs uppercase tracking-widest hover:text-brand-accent transition-colors underline decoration-2 underline-offset-4"
                            >
                                <Upload size={16} />
                                Upload File
                            </button>
                        </div>
                    )}
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                />
                <canvas ref={canvasRef} className="hidden" />
                <input type="hidden" name="image" value={capturedImage || ""} />
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isPending || uploading}
                className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-lg uppercase tracking-widest shadow-xl shadow-gray-200 hover:bg-brand-accent active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
                {uploading ? (
                    <Loader2 className="animate-spin" />
                ) : isPending ? (
                    "Synchronizing..."
                ) : (
                    <>
                        <Check size={24} />
                        {initialData ? "Apply Changes" : "Launch Item"}
                    </>
                )}
            </button>
        </form>
    );
};
