import { prisma } from "../utils/prisma.js";

export async function listProducts(req,res) {
  const { category, search, featured, sort, limit } = req.query;
  const where = {};
  if (category) where.category = category;
  if (featured === "true") where.isFeatured = true;
  if (search) where.OR = [{name:{contains:search,mode:"insensitive"}},{description:{contains:search,mode:"insensitive"}}];

  let orderBy = { createdAt:"desc" };
  if (sort === "price_asc") orderBy = {price:"asc"};
  if (sort === "price_desc") orderBy = {price:"desc"};

  const products = await prisma.product.findMany({
    where, orderBy, take: limit ? Number(limit) : undefined
  });
  res.json({products});
}

export async function getProduct(req,res) {
  const product = await prisma.product.findUnique({where:{id:req.params.id}});
  if (!product) return res.status(404).json({message:"Product not found."});
  res.json({product});
}

export async function createProduct(req,res) {
  const product = await prisma.product.create({data:req.body});
  res.status(201).json({product});
}

export async function updateProduct(req,res) {
  const product = await prisma.product.update({where:{id:req.params.id},data:req.body});
  res.json({product});
}

export async function deleteProduct(req,res) {
  await prisma.product.delete({where:{id:req.params.id}});
  res.status(204).send();
}
