export type UserRole = "USER" | "SHOP_OWNER";

export interface User {
    id: string;
    name?: string | null;
    email: string;
    password?: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}
