import homeBanner from "../../images/iteration-1-images/home-banner.png";
import { Link } from "react-router-dom";
import "./Home.css";
import Header from "../components/Header";

export default function Home() {
  return (
    <div className="home">
      <section
        className="hero"
        style={{ backgroundImage: `url(${homeBanner})` }}
      >
        <Header page="home-header" />
        <div className="hero-content">
          <h1>
            KOD ACIKTIRIR
            <br />
            PIZZA, DOYURUR
          </h1>
          <Link to="/order-pizza" className="cta-button">
            ACIKTIM
          </Link>
        </div>
      </section>
    </div>
  );
}
