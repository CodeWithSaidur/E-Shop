import dbConnect from "@/lib/mongodb";
import { UserModel } from "../models/UserModel";
import { User, UserRole } from "@/domain/entities/User";
import { UserRepository } from "@/domain/repositories/UserRepository";

export class MongooseUserRepository implements UserRepository {
    async findByEmail(email: string): Promise<User | null> {
        await dbConnect();
        const user = await UserModel.findOne({ email }).lean();
        if (!user) return null;
        return {
            id: (user as any)._id.toString(),
            name: user.name,
            email: user.email,
            password: user.password,
            role: user.role as UserRole,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    async findById(id: string): Promise<User | null> {
        await dbConnect();
        const user = await UserModel.findById(id).lean();
        if (!user) return null;
        return {
            id: (user as any)._id.toString(),
            name: user.name,
            email: user.email,
            password: user.password,
            role: user.role as UserRole,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    async create(userData: Omit<User, "id" | "createdAt" | "updatedAt">): Promise<User> {
        await dbConnect();
        const user = await UserModel.create({
            ...userData,
        });
        return {
            id: (user as any)._id.toString(),
            name: user.name,
            email: user.email,
            password: user.password,
            role: user.role as UserRole,
            createdAt: (user as any).createdAt,
            updatedAt: (user as any).updatedAt,
        };
    }
}
