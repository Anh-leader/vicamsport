import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="container empty-state"><h1>404</h1><p>Trang bạn tìm kiếm không tồn tại.</p><Link className="btn btn-dark" to="/">VỀ TRANG CHỦ</Link></div>;
}
