import Cards from "../../Components/Cards";
import Comments from "../../Components/Comments";
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";
import "./stiles.css";

export default function Reviews() {
  return (
    <>
      <Header />

      <main className="dsct-reviews-main">
        <section id="dsct-reviews-section">
          <div className="dsct-container">
            <div className="dsct-reviews-cards-container">
              <h3>Venha nos visitar</h3>
              <Cards />
              <Cards />
            </div>
            <div>
              <Comments />
            </div>
            <div>
              <Footer />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
