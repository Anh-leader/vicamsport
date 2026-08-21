import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img src={product.imageUrl} alt={product.name} />
        {product.isNew && <span className="badge">NEW</span>}
      </Link>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
          <p className="price">{money.format(product.price)}</p>
        </div>
        <button className="add-icon" onClick={() => addToCart(product)} aria-label="Thêm vào giỏ">
          <ShoppingBag size={18} />
        </button>
      </div>
    </article>
  );
}
