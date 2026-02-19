import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ProductForm } from "@/presentation/components/ProductForm";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

export default async function NewProductPage() {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== "SHOP_OWNER") {
        redirect("/login");
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 text-xs font-black text-gray-400 hover:text-brand-accent transition-all mb-12 uppercase tracking-[0.2em] group"
            >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Return to HQ
            </Link>

            <div className="bg-white p-12 sm:p-16 rounded-[48px] border-2 border-gray-100 shadow-2xl shadow-gray-100 relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-3 bg-brand-light/30 rounded-2xl text-brand-deep border-2 border-brand-base">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">New Arrival</h1>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">Define your masterpiece</p>
                        </div>
                    </div>
                    <ProductForm />
                </div>

                {/* Decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-light/10 rounded-full -mr-16 -mt-16 opacity-50" />
            </div>
        </div>
    );
}
