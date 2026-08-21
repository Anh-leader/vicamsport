import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";
import api from "../services/api";
import { useCart } from "../context/CartContext";

const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);

  useEffect(() => { api.get(`/products/${id}`).then(({ data }) => setProduct(data.product)); }, [id]);

  if (!product) return <div className="loading container">Đang tải...</div>;

  return (
    <section className="container detail-page">
      <Link to="/products" className="back-link"><ArrowLeft size={17} /> Tất cả sản phẩm</Link>
      <div className="detail-grid">
        <div className="detail-image"><img src={product.imageUrl} alt={product.name} /></div>
        <div className="detail-content">
          <p className="product-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{money.format(product.price)}</p>
          <p className="detail-description">{product.description}</p>

          <div className="option">
            <div className="option-label">SIZE <strong>{size}</strong></div>
            <div className="sizes">{product.sizes.map((s) => <button className={size === s ? "selected" : ""} onClick={() => setSize(s)} key={s}>{s}</button>)}</div>
          </div>

          <div className="quantity">
            <span>SỐ LƯỢNG</span>
            <div><button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button><b>{qty}</b><button onClick={() => setQty(qty + 1)}><Plus size={16} /></button></div>
          </div>

          <button className="btn btn-dark full" onClick={() => addToCart(product, size, qty)}><ShoppingBag size={19} /> THÊM VÀO GIỎ</button>
        </div>
      </div>
    </section>
  );
}
