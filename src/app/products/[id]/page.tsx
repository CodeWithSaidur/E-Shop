import { MongooseProductRepository } from "@/infrastructure/repositories/MongooseProductRepository";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingCart, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const productRepo = new MongooseProductRepository();
    const product = await productRepo.findById(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="bg-white min-h-screen">
            <div className="container mx-auto px-4 py-12">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs font-black text-gray-400 hover:text-brand-accent transition-all mb-16 uppercase tracking-[0.2em] group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Collection
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Image Display */}
                    <div className="relative group">
                        <div className="aspect-[4/5] bg-gray-50 rounded-[48px] overflow-hidden border-2 border-gray-100 shadow-2xl relative">
                            {product.image ? (
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-200 font-black text-9xl uppercase tracking-tighter">
                                    {product.name.charAt(0)}
                                </div>
                            )}
                        </div>
                        {/* Decor */}
                        <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-brand-light/10 rounded-full" />

                    </div>

                    {/* Details Content */}
                    <div className="flex flex-col">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-900 text-white font-black text-[10px] uppercase tracking-widest mb-8 w-fit">
                            <Star size={10} className="fill-brand-base text-brand-base" />
                            Verified Authentic
                        </div>

                        <h1 className="text-6xl sm:text-7xl font-black text-gray-900 tracking-tighter leading-none mb-4 uppercase">
                            {product.name}
                        </h1>

                        <div className="flex items-end gap-4 mb-10">
                            <p className="text-5xl font-black text-brand-accent tracking-tighter">
                                ${product.price.toFixed(2)}
                            </p>
                            <p className="text-gray-300 font-bold mb-1 line-through text-xl">$ {(product.price * 1.2).toFixed(2)}</p>
                        </div>

                        <div className="prose prose-xl text-gray-500 font-medium leading-relaxed mb-12">
                            <p>{product.description}</p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="flex-1 flex items-center justify-center gap-3 bg-gray-900 text-white py-6 rounded-3xl font-black text-lg uppercase tracking-widest hover:bg-brand-accent transition transform active:scale-95 shadow-2xl shadow-gray-200">
                                <ShoppingCart size={24} />
                                Add to Bag
                            </button>
                        </div>

                        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center gap-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600 border border-green-100">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Protection</p>
                                    <p className="text-sm font-bold text-gray-900">2 Year Warranty</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
