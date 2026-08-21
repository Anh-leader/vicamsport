import jwt from "jsonwebtoken";
import { prisma } from "../utils/prisma.js";

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message:"Authentication required." });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where:{ id:payload.id } });
    if (!user) return res.status(401).json({ message:"User not found." });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ message:"Invalid or expired token." });
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "ADMIN") return res.status(403).json({ message:"Admin only." });
  next();
}
