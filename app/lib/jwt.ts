import jwt, { SignOptions } from "jsonwebtoken";

/**
 * Load & validate env once
 */
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

/**
 * Strongly typed token payload
 */
export interface JwtPayload {
  userId: string;
}

/**
 * Sign JWT (production-safe)
 */
export function signToken(
  payload: JwtPayload,
  options?: SignOptions
): string {
  return jwt.sign(payload, JWT_SECRET as string, {
    expiresIn: "7d",
    ...options,
  });
}
