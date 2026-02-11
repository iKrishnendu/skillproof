import jwt from "jsonwebtoken";
import { env } from "@/lib/env";

export function verifyAuth(req: Request) {
  const authHeader = req.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    return decoded;
  } catch {
    return null;
  }
}
