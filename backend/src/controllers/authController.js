import bcrypt from "bcryptjs";
import { prisma } from "../utils/prisma.js";
import { safeUser, signToken } from "../utils/auth.js";

export async function register(req,res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({message:"Vui lòng nhập đầy đủ thông tin."});
  if (password.length < 6) return res.status(400).json({message:"Mật khẩu phải có ít nhất 6 ký tự."});
  const exists = await prisma.user.findUnique({where:{email}});
  if (exists) return res.status(409).json({message:"Email đã được sử dụng."});
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({data:{name,email,passwordHash}});
  res.status(201).json({user:safeUser(user),token:signToken(user)});
}

export async function login(req,res) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({where:{email}});
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({message:"Email hoặc mật khẩu không đúng."});
  res.json({user:safeUser(user),token:signToken(user)});
}

export function me(req,res) { res.json({user:safeUser(req.user)}); }
