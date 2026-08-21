import { prisma } from "../utils/prisma.js";

export async function createOrder(req,res) {
  const { fullName, phone, address, note, items } = req.body;
  if (!fullName || !phone || !address || !items?.length) return res.status(400).json({message:"Thông tin đơn hàng chưa đầy đủ."});

  const ids = items.map(i => i.productId);
  const products = await prisma.product.findMany({where:{id:{in:ids}}});
  const map = new Map(products.map(p => [p.id,p]));
  let total = 0;

  const normalized = items.map(item => {
    const product = map.get(item.productId);
    if (!product) throw new Error("Product not found.");
    const quantity = Math.max(1, Number(item.quantity));
    if (quantity > product.stock) throw new Error(`Không đủ tồn kho cho ${product.name}.`);
    if (!product.sizes.includes(item.size)) throw new Error(`Size không hợp lệ cho ${product.name}.`);
    total += product.price * quantity;
    return { product, quantity, size:item.size };
  });

  const shipping = total >= 1000000 ? 0 : 30000;
  const order = await prisma.$transaction(async tx => {
    const created = await tx.order.create({
      data:{userId:req.user.id,fullName,phone,address,note,total:total+shipping,
        items:{create:normalized.map(({product,quantity,size}) => ({productId:product.id,name:product.name,price:product.price,quantity,size}))}}
    });
    for (const {product,quantity} of normalized) await tx.product.update({where:{id:product.id},data:{stock:{decrement:quantity}}});
    return created;
  });

  res.status(201).json({order});
}

export async function myOrders(req,res) {
  const orders = await prisma.order.findMany({where:{userId:req.user.id},include:{items:true},orderBy:{createdAt:"desc"}});
  res.json({orders});
}

export async function allOrders(req,res) {
  const orders = await prisma.order.findMany({include:{items:true,user:{select:{id:true,name:true,email:true}}},orderBy:{createdAt:"desc"}});
  res.json({orders});
}

export async function updateOrderStatus(req,res) {
  const order = await prisma.order.update({where:{id:req.params.id},data:{status:req.body.status}});
  res.json({order});
}
