import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { ProductForm } from "@/presentation/components/ProductForm";
import { ArrowLeft, Edit3 } from "lucide-react";
import Link from "next/link";
import { MongooseProductRepository } from "@/infrastructure/repositories/MongooseProductRepository";
import { GetProductById } from "@/application/use-cases/product/GetProductById";

export default async function EditProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== "SHOP_OWNER") {
        redirect("/login");
    }

    const { id } = await params;
    const productRepo = new MongooseProductRepository();
    const getProductUseCase = new GetProductById(productRepo);
    const product = await getProductUseCase.execute(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 text-xs font-black text-gray-400 hover:text-brand-accent transition-all mb-12 uppercase tracking-[0.2em] group"
            >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to Dashboard
            </Link>

            <div className="bg-white p-12 sm:p-16 rounded-[48px] border-2 border-gray-100 shadow-2xl shadow-gray-100 relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-3 bg-brand-light/30 rounded-2xl text-brand-deep border-2 border-brand-base">
                            <Edit3 size={24} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Fine Tune</h1>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">Edit product details</p>
                        </div>
                    </div>
                    <ProductForm initialData={product} />
                </div>
            </div>
        </div>
    );
}
