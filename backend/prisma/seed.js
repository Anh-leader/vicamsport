import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const products = [
  {
    name:"VICAM Core Training Tee", slug:"vicam-core-training-tee", category:"ÁO",
    description:"Áo training form regular với chất liệu nhẹ, thoáng khí và phù hợp cho cả tập luyện lẫn hoạt động hằng ngày.",
    price:349000, stock:120, sizes:["S","M","L","XL"], isNew:true, isFeatured:true,
    imageUrl:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"
  },
  {
    name:"VICAM Performance Tee", slug:"vicam-performance-tee", category:"ÁO",
    description:"Thiết kế tối giản, nhanh khô và dễ phối cùng quần training hoặc casual.",
    price:399000, stock:95, sizes:["S","M","L","XL"], isNew:true, isFeatured:true,
    imageUrl:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"
  },
  {
    name:"VICAM Essential Shorts", slug:"vicam-essential-shorts", category:"QUẦN",
    description:"Quần short thể thao nhẹ với cạp co giãn, tối ưu cho chạy bộ và gym.",
    price:429000, stock:80, sizes:["S","M","L","XL"], isNew:false, isFeatured:true,
    imageUrl:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85"
  },
  {
    name:"VICAM Motion Pants", slug:"vicam-motion-pants", category:"QUẦN",
    description:"Quần dài thể thao phom gọn, linh hoạt trong chuyển động.",
    price:599000, stock:60, sizes:["S","M","L","XL"], isNew:true, isFeatured:true,
    imageUrl:"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85"
  },
  {
    name:"VICAM Training Cap", slug:"vicam-training-cap", category:"PHỤ KIỆN",
    description:"Mũ training thiết kế tối giản với khả năng điều chỉnh phía sau.",
    price:249000, stock:100, sizes:["FREE"], isNew:false, isFeatured:false,
    imageUrl:"https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85"
  },
  {
    name:"VICAM Crossbody Bag", slug:"vicam-crossbody-bag", category:"PHỤ KIỆN",
    description:"Túi crossbody nhỏ gọn dành cho điện thoại, ví và vật dụng cá nhân.",
    price:329000, stock:75, sizes:["FREE"], isNew:true, isFeatured:false,
    imageUrl:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  }
];

async function main() {
  const passwordHash = await bcrypt.hash("Admin@123", 10);
  await prisma.user.upsert({
    where:{ email:"admin@vicamsport.com" },
    update:{ passwordHash, role:"ADMIN", name:"VICAM Admin" },
    create:{ email:"admin@vicamsport.com", passwordHash, role:"ADMIN", name:"VICAM Admin" }
  });

  for (const p of products) {
    await prisma.product.upsert({ where:{ slug:p.slug }, update:p, create:p });
  }
  console.log(`Seeded ${products.length} products.`);
}

main().finally(() => prisma.$disconnect());
