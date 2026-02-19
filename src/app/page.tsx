import { MongooseProductRepository } from "@/infrastructure/repositories/MongooseProductRepository";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default async function HomePage() {
  const productRepo = new MongooseProductRepository();
  const products = await productRepo.findAll();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl sm:text-8xl font-black text-gray-900 leading-[0.9] tracking-tighter mb-8 italic">
              BARBHUIYA <br />
              <span className="text-brand-accent">
                ENTERPRISE.
              </span>
            </h1>
            <p className="text-xl text-gray-500 font-black max-w-xl mb-10 uppercase tracking-tight">
              Premium Corporate Governance & Strategic Commerce.
            </p>

          </div>
        </div>

        {/* Background Decor */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-brand-light/20 rounded-full" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-brand-accent/10 rounded-full" />
      </section>

      {/* Product Grid */}
      <section className="container mx-auto px-4 pb-24">
        <div className="flex items-end justify-between mb-12 border-b-2 border-gray-50 pb-8">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-gray-900">CURATED ITEMS</h2>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-1">Featured Selection</p>
          </div>
          <span className="text-gray-300 font-black text-5xl opacity-20">01</span>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 rounded-[40px] border-4 border-dashed border-gray-100">
            <p className="text-gray-400 font-bold text-xl uppercase tracking-tighter">No items arrived yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group relative flex flex-col"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[32px] bg-gray-100 relative mb-6">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-200 font-black text-8xl">
                      {product.name.charAt(0)}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />

                  {/* Floating Price Tag */}
                  <div className="absolute bottom-6 left-6 bg-white px-4 py-2 rounded-2xl shadow-xl font-black text-gray-900">
                    ${product.price.toFixed(2)}
                  </div>
                </div>

                <div className="flex flex-col gap-1 pr-6">
                  <h3 className="text-xl font-black text-gray-900 group-hover:text-brand-accent transition-colors">
                    {product.name.toUpperCase()}
                  </h3>
                  <p className="text-sm text-gray-400 font-bold line-clamp-1 uppercase tracking-wider">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 text-brand-accent font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                  View Detail <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
