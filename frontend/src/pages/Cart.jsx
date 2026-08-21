import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export default function Cart() {
  const { items, total, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  if (!items.length) return <div className="container empty-state cart-empty"><h1>GIỎ HÀNG ĐANG TRỐNG</h1><p>Hãy chọn sản phẩm bạn yêu thích.</p><Link className="btn btn-dark" to="/products">SHOP NOW <ArrowRight size={17} /></Link></div>;

  return (
    <section className="container cart-page">
      <div className="page-heading"><div><p className="eyebrow">YOUR BAG</p><h1>GIỎ HÀNG</h1></div></div>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map(({ key, product, size, quantity }) => (
            <div className="cart-item" key={key}>
              <img src={product.imageUrl} alt={product.name} />
              <div className="cart-item-info">
                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>
                <p>Size: {size}</p>
                <div className="cart-controls">
                  <div className="qty"><button onClick={() => updateQuantity(key, quantity - 1)}><Minus size={14}/></button><span>{quantity}</span><button onClick={() => updateQuantity(key, quantity + 1)}><Plus size={14}/></button></div>
                  <button className="remove" onClick={() => removeItem(key)}><Trash2 size={15}/> XÓA</button>
                </div>
              </div>
              <strong>{money.format(product.price * quantity)}</strong>
            </div>
          ))}
        </div>
        <aside className="summary">
          <h2>ORDER SUMMARY</h2>
          <div><span>Tạm tính</span><strong>{money.format(total)}</strong></div>
          <div><span>Phí vận chuyển</span><strong>{total >= 1000000 ? "Miễn phí" : money.format(30000)}</strong></div>
          <hr />
          <div className="summary-total"><span>Tổng</span><strong>{money.format(total + (total >= 1000000 ? 0 : 30000))}</strong></div>
          <button className="btn btn-dark full" onClick={() => navigate("/checkout")}>CHECKOUT <ArrowRight size={17}/></button>
        </aside>
      </div>
    </section>
  );
}
