import { ProductRepository } from "@/domain/repositories/ProductRepository";
import { UpdateProductInput, Product } from "@/domain/entities/Product";
import { productSchema } from "@/domain/validation/productSchema";

export class UpdateProduct {
    constructor(private productRepository: ProductRepository) { }

    async execute(id: string, input: UpdateProductInput): Promise<Product> {
        try {
            // We use partial validation for update
            const validated = productSchema.partial().parse(input);
            return this.productRepository.update(id, validated);
        } catch (error) {
            if (error instanceof Error && "errors" in error) {
                console.error("Update validation failed:", (error as any).errors);
                throw new Error("Update Validation Failed: " + (error as any).errors.map((e: any) => `${e.path.join('.')}: ${e.message}`).join(", "));
            }
            throw error;
        }
    }

}
