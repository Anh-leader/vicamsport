import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products?featured=true&limit=4").then(({ data }) => setProducts(data.products));
  }, []);

  return (
    <>
      <section className="hero hero-brand">
        <div className="hero-stage">
          <div className="hero-figure hero-figure-left" aria-hidden="true">
            <div className="hoodie"></div>
          </div>

          <div className="hero-brand-card">
            <div className="brand-v">V</div>
            <div className="brand-name">VICAM <span>SPORTS</span></div>
            <div className="brand-line"><span>MODERN</span> • <span>BOLD</span> • <span>CLEAN</span></div>
            <div className="brand-phone">0336.28.68.79</div>
          </div>

          <div className="hero-figure hero-figure-right" aria-hidden="true">
            <div className="shirt"></div>
          </div>
        </div>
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
