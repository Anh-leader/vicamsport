import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export default function Orders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api.get("/orders/my").then(({data}) => setOrders(data.orders)); }, []);

  return <section className="container orders-page">
    <div className="page-heading"><div><p className="eyebrow">ACCOUNT</p><h1>ĐƠN HÀNG CỦA TÔI</h1></div></div>
    {!orders.length ? <div className="empty-state"><h2>Chưa có đơn hàng</h2><Link className="text-link" to="/products">Bắt đầu mua sắm →</Link></div> :
      <div className="orders-list">{orders.map(order => <article className="order-card" key={order.id}>
        <div><strong>#{order.id.slice(0,8).toUpperCase()}</strong><span>{new Date(order.createdAt).toLocaleDateString("vi-VN")}</span></div>
        <span className={`status ${order.status}`}>{order.status}</span>
        <strong>{money.format(order.total)}</strong>
      </article>)}</div>}
  </section>;
}
