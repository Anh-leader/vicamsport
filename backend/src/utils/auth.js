import jwt from "jsonwebtoken";

export function signToken(user) {
  return jwt.sign({ id:user.id, role:user.role }, process.env.JWT_SECRET, { expiresIn:"7d" });
}

export function safeUser(user) {
  return { id:user.id, name:user.name, email:user.email, role:user.role };
}
