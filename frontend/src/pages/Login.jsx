import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault(); setError("");
    try { await login(form.email, form.password); navigate(location.state?.from || "/"); }
    catch (err) { setError(err.response?.data?.message || "Email hoặc mật khẩu không đúng."); }
  }

  return <section className="auth-page"><form className="auth-card" onSubmit={submit}>
    <p className="eyebrow">WELCOME BACK</p><h1>ĐĂNG NHẬP</h1>
    {error && <div className="form-error">{error}</div>}
    <label>Email<input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label>
    <label>Mật khẩu<input type="password" required value={form.password} onChange={e => setForm({...form,password:e.target.value})}/></label>
    <button className="btn btn-dark full">ĐĂNG NHẬP</button>
    <p className="auth-switch">Chưa có tài khoản? <Link to="/register">Đăng ký</Link></p>
  </form></section>;
}
