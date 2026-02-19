import { ProductRepository } from "@/domain/repositories/ProductRepository";
import { CreateProductInput, Product } from "@/domain/entities/Product";
import { productSchema } from "@/domain/validation/productSchema";

export class CreateProduct {
    constructor(private productRepository: ProductRepository) { }

    async execute(input: CreateProductInput): Promise<Product> {
        try {
            const validated = productSchema.parse(input);
            return this.productRepository.create(validated);
        } catch (error) {
            if (error instanceof Error && "errors" in error) {
                console.error("Validation failed:", (error as any).errors);
                throw new Error("Validation Failed: " + (error as any).errors.map((e: any) => `${e.path.join('.')}: ${e.message}`).join(", "));
            }
            throw error;
        }
    }

}
