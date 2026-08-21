import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = params.get("category") || "";
  const search = params.get("search") || "";
  const featured = params.get("featured") || "";

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams({ ...(category && { category }), ...(search && { search }), ...(featured && { featured }) });
    api.get(`/products?${query}`).then(({ data }) => setProducts(data.products)).finally(() => setLoading(false));
  }, [category, search, featured]);

  function sort(value) {
    const next = new URLSearchParams(params);
    next.set("sort", value);
    setParams(next);
  }

  return (
    <section className="container products-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">VICAM SPORT</p>
          <h1>{search ? `KẾT QUẢ: "${search}"` : category || "ALL PRODUCTS"}</h1>
          <p>{products.length} sản phẩm</p>
        </div>
        <select onChange={(e) => sort(e.target.value)} defaultValue="">
          <option value="">Sắp xếp</option>
          <option value="price_asc">Giá: thấp đến cao</option>
          <option value="price_desc">Giá: cao đến thấp</option>
          <option value="newest">Mới nhất</option>
        </select>
      </div>
      {loading ? <div className="loading">Đang tải sản phẩm...</div> : (
        products.length ? <div className="product-grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div> :
        <div className="empty-state"><h2>Không tìm thấy sản phẩm</h2><p>Thử từ khóa hoặc danh mục khác.</p></div>
      )}
    </section>
  );
}
