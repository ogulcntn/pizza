import { Link } from "react-router-dom";
import "./Header.css";
export default function Header({ page }) {
  return (
    <header className={`site-header ${page}`}>
      <Link to="/" className="logo">
        <img
          className="headerImg"
          src="../images/iteration-1-images/logo.svg"
        />
      </Link>
      {page === "order-header" && (
        <nav className="breadcrumb">
          <Link to="/">Anasayfa</Link>
          <span>-</span>
          <span>Sipariş Oluştur</span>
          <span>-</span>
          <span>Sonuç</span>
        </nav>
      )}
    </header>
  );
}
