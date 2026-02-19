"use client";

import { useTransition } from "react";
import { deleteProductAction } from "@/presentation/actions/productActions";
import { Trash2, Loader2 } from "lucide-react";

export const DeleteProductButton = ({ id }: { id: string }) => {
    const [isPending, startTransition] = useTransition();

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
            startTransition(async () => {
                try {
                    await deleteProductAction(id);
                } catch (err) {
                    alert("Failed to delete product");
                }
            });
        }
    };

    return (
        <button
            onClick={handleDelete}
            disabled={isPending}
            className="bg-red-50 p-3 rounded-xl hover:bg-red-100 text-red-500 transition-colors disabled:opacity-50"
            title="Remove Item"
        >
            {isPending ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
        </button>
    );
};
