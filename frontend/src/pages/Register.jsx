import React, { useState } from "react";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault(); setError("");
    try { await register(form); navigate("/"); }
    catch (err) { setError(err.response?.data?.message || "Đăng ký thất bại."); }
  }

  return <section className="auth-page"><form className="auth-card" onSubmit={submit}>
    <p className="eyebrow">JOIN VICAM</p><h1>TẠO TÀI KHOẢN</h1>
    {error && <div className="form-error">{error}</div>}
    <label>Họ tên<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})}/></label>
    <label>Email<input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label>
    <label>Mật khẩu<input minLength="6" type="password" required value={form.password} onChange={e => setForm({...form,password:e.target.value})}/></label>
    <button className="btn btn-dark full">ĐĂNG KÝ</button>
    <p className="auth-switch">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
  </form></section>;
}
