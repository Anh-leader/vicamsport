import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import bannerImg from "../assets/banner.png";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products?featured=true&limit=4").then(({ data }) => setProducts(data.products));
  }, []);

  return (
    <>
      <section className="hero-brand">
        <img src={bannerImg} alt="VICAM SPORTS Banner" style={{ width: "100%", height: "auto", display: "block" }} />
      </section>

      <section className="container section">
        <SectionTitle eyebrow="NEW SEASON" title="NEW ARRIVALS" description="Những thiết kế mới nhất của VICAM SPORT." />
        <div className="product-grid">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="center"><Link to="/products" className="text-link">VIEW ALL PRODUCTS <ArrowRight size={17} /></Link></div>
      </section>

      <section className="statement">
        <div className="container statement-inner">
          <p>VICAM SPORT</p>
          <h2>FUNCTIONAL.<br /><em>CONFIDENT.</em><br />EVERYDAY.</h2>
          <Link to="/products" className="btn btn-light">DISCOVER VICAM</Link>
        </div>
      </section>

      <section className="container section categories">
        <SectionTitle eyebrow="EXPLORE" title="SHOP BY CATEGORY" />
        <div className="category-grid">
          <Link to="/products?category=ÁO" className="category-card"><span>01</span><h3>ÁO</h3><ArrowRight /></Link>
          <Link to="/products?category=QUẦN" className="category-card"><span>02</span><h3>QUẦN</h3><ArrowRight /></Link>
          <Link to="/products?category=PHỤ KIỆN" className="category-card"><span>03</span><h3>PHỤ KIỆN</h3><ArrowRight /></Link>
        </div>
      </section>
    </>
  );
}
