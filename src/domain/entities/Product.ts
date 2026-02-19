export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image?: string;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
export type UpdateProductInput = Partial<CreateProductInput>;
