import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(query)}`);
    setOpen(false);
  }

  return (
    <>
      <div className="topbar">MIỄN PHÍ SHIP CHO CÁC ĐƠN HÀNG TỪ 1.000.000₫</div>
      <header className="header">
        <Link to="/" className="brand">
          <span className="brand-mark">V</span>
          <span className="brand-word">VICAM <span>SPORT</span></span>
        </Link>

        <nav className={`nav ${open ? "nav-open" : ""}`}>
          <NavLink to="/">TRANG CHỦ</NavLink>
          <NavLink to="/products?category=ÁO">ÁO</NavLink>
          <NavLink to="/products?category=QUẦN">QUẦN</NavLink>
          <NavLink to="/products?category=PHỤ KIỆN">PHỤ KIỆN</NavLink>
          <NavLink to="/products?featured=true">BST MỚI</NavLink>
        </nav>

        <div className="header-actions">
          <form onSubmit={submit} className="search-box">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm sản phẩm..." />
            <button aria-label="Tìm kiếm"><Search size={19} /></button>
          </form>
          {user ? (
            <button className="icon-btn user-btn" onClick={() => { logout(); navigate("/"); }}>
              <UserRound size={21} />
            </button>
          ) : (
            <Link to="/login" className="icon-btn"><UserRound size={21} /></Link>
          )}
          <Link to="/cart" className="icon-btn cart-icon">
            <ShoppingBag size={21} />
            {count > 0 && <span>{count}</span>}
          </Link>
          <button className="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
