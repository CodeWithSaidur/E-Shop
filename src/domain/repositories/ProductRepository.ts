import { Product, CreateProductInput, UpdateProductInput } from "../entities/Product";

export interface ProductRepository {
    findAll(): Promise<Product[]>;
    findById(id: string): Promise<Product | null>;
    create(product: CreateProductInput): Promise<Product>;
    update(id: string, product: UpdateProductInput): Promise<Product>;
    delete(id: string): Promise<void>;
}
