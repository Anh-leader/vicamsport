import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid container">
        <div>
          <div className="brand footer-brand"><img src={logo} alt="VICAM SPORT" className="brand-logo" /></div>
          <p>Performance clothing for everyday movement.</p>
        </div>
        <div>
          <h4>SHOP</h4>
          <Link to="/products?category=ÁO">Áo</Link>
          <Link to="/products?category=QUẦN">Quần</Link>
          <Link to="/products?category=PHỤ KIỆN">Phụ kiện</Link>
        </div>
        <div>
          <h4>SUPPORT</h4>
          <a href="mailto:support@vicamsport.com">support@vicamsport.com</a>
          <span>Hotline: 1900 6868</span>
          <span>Mon - Sun: 08:00 - 22:00</span>
        </div>
        <div>
          <h4>FOLLOW</h4>
          <span>Instagram</span>
          <span>TikTok</span>
          <span>Facebook</span>
        </div>
      </div>
      <div className="footer-bottom">© 2026 VICAM SPORT. ALL RIGHTS RESERVED.</div>
    </footer>
  );
}
