import dbConnect from "@/lib/mongodb";
import { ProductModel } from "../models/ProductModel";
import { Product, CreateProductInput, UpdateProductInput } from "@/domain/entities/Product";
import { ProductRepository } from "@/domain/repositories/ProductRepository";

export class MongooseProductRepository implements ProductRepository {
    async findAll(): Promise<Product[]> {
        await dbConnect();
        const products = await ProductModel.find().sort({ createdAt: -1 }).lean();
        return products.map((p: any) => ({
            id: p._id.toString(),
            name: p.name,
            description: p.description,
            price: p.price,
            image: p.image,
            createdAt: p.createdAt,
            updatedAt: p.updatedAt,
        }));
    }

    async findById(id: string): Promise<Product | null> {
        await dbConnect();
        const p = await ProductModel.findById(id).lean();
        if (!p) return null;
        return {
            id: (p as any)._id.toString(),
            name: p.name,
            description: p.description,
            price: p.price,
            image: p.image,
            createdAt: (p as any).createdAt,
            updatedAt: (p as any).updatedAt,
        };
    }

    async create(product: CreateProductInput): Promise<Product> {
        await dbConnect();
        const p = await ProductModel.create(product);
        return {
            id: (p as any)._id.toString(),
            name: p.name,
            description: p.description,
            price: p.price,
            image: p.image,
            createdAt: (p as any).createdAt,
            updatedAt: (p as any).updatedAt,
        };
    }

    async update(id: string, product: UpdateProductInput): Promise<Product> {
        await dbConnect();
        const p = await ProductModel.findByIdAndUpdate(id, product, { new: true }).lean();
        if (!p) throw new Error("Product not found");
        return {
            id: (p as any)._id.toString(),
            name: p.name,
            description: p.description,
            price: p.price,
            image: p.image,
            createdAt: (p as any).createdAt,
            updatedAt: (p as any).updatedAt,
        };
    }

    async delete(id: string): Promise<void> {
        await dbConnect();
        await ProductModel.findByIdAndDelete(id);
    }
}
