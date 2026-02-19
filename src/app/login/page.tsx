"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { KeyRound, ShieldAlert, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (res?.error) {
                setError("AUTHENTICATION FAILED. PLEASE VERIFY CREDENTIALS.");
            } else {
                router.push("/dashboard");
                router.refresh();
            }
        } catch (err) {
            setError("SYSTEM ERROR. TRY AGAIN LATER.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] bg-gray-50 px-4">
            <div className="w-full max-w-lg">
                <div className="bg-white p-10 sm:p-16 rounded-[40px] shadow-2xl shadow-brand-accent/5 border-2 border-gray-100 relative overflow-hidden">

                    {/* Header */}
                    <div className="relative z-10 mb-12 text-center">
                        <div className="w-20 h-20 bg-brand-light/30 rounded-3xl flex items-center justify-center mx-auto mb-6 transform -rotate-12 border-2 border-brand-base">
                            <KeyRound size={32} className="text-brand-deep" />
                        </div>
                        <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 italic">GOVERNANCE</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest px-8"> Restricted access for store owners only</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                        {error && (
                            <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl border-2 border-red-100 text-xs font-black uppercase tracking-wider animate-shake">
                                <ShieldAlert size={20} />
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-6 py-5 rounded-2xl border-2 border-gray-100 focus:border-brand-accent focus:ring-4 focus:ring-brand-light/20 outline-none transition-all font-bold tracking-tight"
                                placeholder="owner@eshop.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Access Key</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-6 py-5 rounded-2xl border-2 border-gray-100 focus:border-brand-accent focus:ring-4 focus:ring-brand-light/20 outline-none transition-all font-bold tracking-tight"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-6 bg-gray-900 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-brand-accent transition transform active:scale-[0.98] shadow-xl shadow-gray-200 disabled:opacity-50 flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>
                                    PROCEED <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-light/10 rounded-full -mr-16 -mt-16" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-accent/10 rounded-full -ml-16 -mb-16" />
                </div>

                <p className="mt-8 text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] cursor-default hover:text-gray-400 transition-colors">
                    SECURE PROTOCOL V2.0.26
                </p>
            </div>
        </div>
    );
}
