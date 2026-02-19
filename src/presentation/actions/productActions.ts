"use server";

import { MongooseProductRepository } from "@/infrastructure/repositories/MongooseProductRepository";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { CreateProduct } from "@/application/use-cases/product/CreateProduct";
import { UpdateProduct } from "@/application/use-cases/product/UpdateProduct";
import { uploadImage } from "@/lib/cloudinary";

const productRepo = new MongooseProductRepository();
const createProductUseCase = new CreateProduct(productRepo);
const updateProductUseCase = new UpdateProduct(productRepo);

export async function createProductAction(formData: FormData) {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== "SHOP_OWNER") {
        throw new Error("Unauthorized");
    }

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const priceRaw = formData.get("price") as string;
    const price = parseFloat(priceRaw);
    const imageData = formData.get("image") as string;

    console.log("createProductAction: Attempting create with:", { name, description, price, hasImage: !!imageData });

    let imageUrl = "";
    if (imageData && imageData.startsWith("data:image")) {
        try {
            console.log("createProductAction: Uploading to Cloudinary...");
            imageUrl = await uploadImage(imageData);
            console.log("createProductAction: Cloudinary URL success:", imageUrl);
        } catch (error) {
            console.error("createProductAction: Cloudinary Upload Error:", error);
            // We'll continue without the image or throw depending on preference. 
            // Here we'll try to proceed to see if it's the schema causing the crash.
        }
    }

    try {
        await createProductUseCase.execute({
            name,
            description,
            price: isNaN(price) ? 0 : price,
            image: imageUrl || undefined
        });
        console.log("createProductAction: Success");
    } catch (error) {
        console.error("createProductAction: Execution Error:", error);
        throw error;
    }

    revalidatePath("/dashboard");
    revalidatePath("/");
}

export async function updateProductAction(id: string, formData: FormData) {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== "SHOP_OWNER") {
        throw new Error("Unauthorized");
    }

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const priceRaw = formData.get("price") as string;
    const price = parseFloat(priceRaw);
    const imageData = formData.get("image") as string;

    console.log("updateProductAction: Attempting update for", id, "with:", { name, description, price, hasImage: !!imageData });

    let updateData: any = {
        name,
        description,
        price: isNaN(price) ? 0 : price
    };

    if (imageData && imageData.startsWith("data:image")) {
        try {
            console.log("updateProductAction: Uploading new image to Cloudinary...");
            const imageUrl = await uploadImage(imageData);
            updateData.image = imageUrl;
            console.log("updateProductAction: Cloudinary URL success:", imageUrl);
        } catch (error) {
            console.error("updateProductAction: Cloudinary Upload Error in Update:", error);
        }
    }

    try {
        await updateProductUseCase.execute(id, updateData);
        console.log("updateProductAction: Success");
    } catch (error) {
        console.error("updateProductAction: Execution Error:", error);
        throw error;
    }

    revalidatePath("/dashboard");
    revalidatePath("/");
    revalidatePath(`/products/${id}`);
}

export async function deleteProductAction(id: string) {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== "SHOP_OWNER") {
        throw new Error("Unauthorized");
    }

    try {
        await productRepo.delete(id);
        console.log("deleteProductAction: Success for", id);
    } catch (error) {
        console.error("deleteProductAction: Error:", error);
        throw error;
    }

    revalidatePath("/dashboard");
    revalidatePath("/");
}
