import { z } from "zod";

export const productSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    price: z.number().positive("Price must be a positive number"),
    image: z.string().optional().or(z.literal("")).transform(v => v === "" ? undefined : v),

});

export type ProductSchemaType = z.infer<typeof productSchema>;
