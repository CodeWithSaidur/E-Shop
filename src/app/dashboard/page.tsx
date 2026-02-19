import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { PlusCircle, Package, ArrowRight, Grid3X3, Trash2 } from "lucide-react";
import Link from "next/link";
import { MongooseProductRepository } from "@/infrastructure/repositories/MongooseProductRepository";
import { DeleteProductButton } from "@/presentation/components/DeleteProductButton";


export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== "SHOP_OWNER") {
        redirect("/login");
    }

    const productRepo = new MongooseProductRepository();
    const products = await productRepo.findAll();

    return (
        <div className="container mx-auto px-4 py-12 max-w-7xl">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-deep font-black text-[10px] uppercase tracking-[0.2em] mb-4">
                        Management Suite
                    </div>
                    <h1 className="text-5xl font-black text-gray-900 tracking-tighter">DASHBOARD</h1>
                    <p className="text-gray-400 font-bold max-w-md mt-2">
                        You are governing as <span className="text-brand-accent">{session?.user?.email}</span>
                    </p>

                </div>
                <Link
                    href="/dashboard/products/new"
                    className="flex items-center justify-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-[20px] font-black text-sm uppercase tracking-widest hover:bg-brand-accent transition-all transform hover:-translate-y-1 shadow-lg shadow-gray-200"
                >
                    <PlusCircle size={18} />
                    New Product
                </Link>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="bg-white p-8 rounded-[32px] border-2 border-gray-100 shadow-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Total Inventory</p>
                        <div className="flex items-end gap-3">
                            <span className="text-5xl font-black text-gray-900">{products.length}</span>
                            <span className="text-sm font-bold text-gray-400 mb-2 whitespace-nowrap">SKUs Live</span>
                        </div>
                    </div>
                    <Package size={80} className="absolute -bottom-4 -right-4 text-gray-50 group-hover:text-brand-light/50 transition-colors" />
                </div>
            </div>

            {/* Main Table */}
            <div className="bg-white rounded-[32px] border-2 border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b-2 border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-900 text-white rounded-xl">
                            <Grid3X3 size={20} />
                        </div>
                        <h2 className="text-xl font-black tracking-tight">LIVE COLLECTION</h2>
                    </div>
                </div>

                {products.length === 0 ? (
                    <div className="p-20 text-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-gray-200">
                            <Package size={24} className="text-gray-300" />
                        </div>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">The store is currently empty.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Visual</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Product Details</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Valuation</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {products.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="w-16 h-20 bg-gray-100 rounded-2xl overflow-hidden border">
                                                {product.image ? (
                                                    <img src={product.image} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-300 font-black">
                                                        {product.name.charAt(0)}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="font-black text-gray-900 uppercase tracking-tight leading-tight">{product.name}</p>
                                            <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider truncate max-w-[200px]">ID: {product.id}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="font-black text-brand-accent text-lg">${product.price.toFixed(2)}</div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3">
                                                <Link
                                                    href={`/dashboard/products/${product.id}/edit`}
                                                    className="bg-gray-100 p-3 rounded-xl hover:bg-brand-base transition-colors group/edit"
                                                >
                                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                                </Link>
                                                <DeleteProductButton id={product.id} />
                                            </div>

                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
