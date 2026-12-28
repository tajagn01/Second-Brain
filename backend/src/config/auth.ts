import dotenv from "dotenv";

dotenv.config();

function readJwtSecret(): string {
    const secret = process.env.USER_JWT_SECRET;
    if (!secret) throw new Error("USER_JWT_SECRET must be set in the server environment");
    return secret;
}

export const USER_JWT_SECRET = readJwtSecret();
