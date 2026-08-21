import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export default function Checkout() {
  const { user } = useAuth();
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: user?.name || "", phone: "", address: "", note: "" });
  const [submitting, setSubmitting] = useState(false);

  const shipping = total >= 1000000 ? 0 : 30000;

  async function submit(e) {
    e.preventDefault();
    if (!user) return navigate("/login");
    if (!items.length) return navigate("/cart");
    setSubmitting(true);
    try {
      await api.post("/orders", {
        ...form,
        items: items.map(i => ({ productId: i.product.id, quantity: i.quantity, size: i.size }))
      });
      clearCart();
      alert("Đặt hàng thành công!");
      navigate("/orders");
    } catch (err) {
      alert(err.response?.data?.message || "Không thể tạo đơn hàng.");
    } finally { setSubmitting(false); }
  }

  return (
    <section className="container checkout-page">
      <div className="page-heading"><div><p className="eyebrow">CHECKOUT</p><h1>THANH TOÁN</h1></div></div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <h2>THÔNG TIN NHẬN HÀNG</h2>
          {[
            ["fullName","Họ và tên"],["phone","Số điện thoại"],["address","Địa chỉ nhận hàng"]
          ].map(([name, label]) => <label key={name}>{label}<input required value={form[name]} onChange={e => setForm({...form, [name]: e.target.value})}/></label>)}
          <label>Ghi chú<textarea value={form.note} onChange={e => setForm({...form, note: e.target.value})}/></label>
          <button disabled={submitting} className="btn btn-dark full">{submitting ? "ĐANG XỬ LÝ..." : "ĐẶT HÀNG"}</button>
        </form>
        <aside className="summary">
          <h2>YOUR ORDER</h2>
          {items.map(i => <div className="checkout-product" key={i.key}><span>{i.product.name} × {i.quantity}<small>Size {i.size}</small></span><strong>{money.format(i.product.price * i.quantity)}</strong></div>)}
          <hr />
          <div><span>Subtotal</span><strong>{money.format(total)}</strong></div>
          <div><span>Shipping</span><strong>{shipping ? money.format(shipping) : "Free"}</strong></div>
          <div className="summary-total"><span>Total</span><strong>{money.format(total + shipping)}</strong></div>
        </aside>
      </div>
    </section>
  );
}
