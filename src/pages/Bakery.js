import Hero from "../components/Hero";
import Card from "../components/Card";

const bakeryItems = [
  {
    title: "Custom Cakes",
    description: "Celebration cakes for birthdays, weddings, anniversaries, launches, and family events.",
  },
  {
    title: "Pastries",
    description: "Freshly baked pastries prepared for daily orders, gifting, and event trays.",
  },
  {
    title: "Small Chops",
    description: "Party-ready small chops with neat presentation and reliable order handling.",
  },
];

export default function Bakery() {
  return (
    <>
      <Hero
        title="TreatHouse Bakery"
        subtitle="Fresh pastries, artisan breads, custom cakes, and small chops for every occasion."
      />

      <section className="section">
        <div className="service-grid">
          {bakeryItems.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="section bakery-showcase">
        <div>
          <p className="eyebrow">Buttercream cakes</p>
          <h2>Transparent cake pricing for common celebration sizes.</h2>
          <p>
            Use the guide as a starting point for buttercream orders. Final pricing can change with finishing,
            toppers, delivery, and custom design requirements.
          </p>
        </div>
        <img src="/images/buttercream-cake-prices.png" alt="TreatHouse buttercream cake price guide" />
      </section>
    </>
  );
}
