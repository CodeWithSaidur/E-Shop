"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { ShoppingCart, LogOut, LayoutDashboard, User } from "lucide-react";

export const Navbar = () => {
    const { data: session } = useSession();

    return (
        <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-xl">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link href="/" className="text-3xl font-black tracking-tighter text-gray-900 group italic">
                    BARB<span className="text-brand-accent group-hover:text-brand-deep transition-colors">HUIYA</span>
                </Link>


                <div className="flex items-center gap-8">
                    <Link href="/" className="hidden md:block text-xs font-black text-gray-400 hover:text-brand-accent transition-colors uppercase tracking-widest">
                        Home
                    </Link>

                    {session?.user ? (
                        <div className="flex items-center gap-4">
                            {(session.user as any).role === "SHOP_OWNER" && (
                                <Link
                                    href="/dashboard"
                                    className="flex items-center gap-2 bg-brand-light/20 text-brand-deep px-5 py-2.5 rounded-full font-bold hover:bg-brand-light/40 transition-all border border-brand-light text-sm"
                                >
                                    <LayoutDashboard size={16} />
                                    Dashboard
                                </Link>
                            )}
                            <div className="h-8 w-px bg-gray-200 mx-2" />
                            <div className="flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-full border">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-base to-brand-accent flex items-center justify-center text-white shadow-sm">
                                    <User size={16} />
                                </div>
                                <span className="hidden sm:block text-sm font-bold text-gray-700">{session.user.name}</span>
                                <button
                                    onClick={() => signOut()}
                                    className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                                    title="Sign Out"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="bg-gray-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-black transition transform active:scale-95 shadow-lg shadow-gray-200"
                        >
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};
