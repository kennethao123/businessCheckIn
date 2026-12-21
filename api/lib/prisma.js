import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaNeonHttp } from "@prisma/adapter-neon";

export const createPrisma = (env) => {
    const connectionString = env?.DATABASE_URL || process.env.DATABASE_URL;

    if (!connectionString) {
        throw new Error("DATABASE_URL is not defined");
    }

    const adapter = new PrismaNeonHttp(connectionString);

    return new PrismaClient({ adapter });
};