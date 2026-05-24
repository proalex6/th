import Hero from "../components/Hero";
import Card from "../components/Card";
import ContactForm from "../components/ContactForm";

const services = [
  {
    title: "Signature Bakery",
    description:
      "Fresh cakes, pastries, small chops, and custom celebration orders made with polished finishing.",
    action: "Order for birthdays, weddings, and daily treats",
  },
  {
    title: "Restaurant",
    description:
      "Comfortable dining with seasonal meals, thoughtful plating, and dependable service.",
    action: "Visit for lunch, dinner, and chef specials",
  },
  {
    title: "Events",
    description:
      "Catering and event support for birthdays, corporate gatherings, weddings, and private celebrations.",
    action: "Plan food, dessert tables, and service",
  },
];

export default function Home() {
  return (
    <>
      <Hero
        title="TreatHouse"
        subtitle="Bakery, restaurant, and event catering crafted for everyday cravings and special occasions."
      />

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">What we do</p>
          <h2>Fresh food, thoughtful service, memorable events.</h2>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <Card key={service.title} {...service} />
          ))}
        </div>
      </section>

      <section className="section gallery-section">
        <div className="section-heading">
          <p className="eyebrow">Cake studio</p>
          <h2>Birthday cakes with clean finishing and bold color.</h2>
        </div>
        <div className="cake-gallery">
          <img src="/images/birthday-cake-white-pink.png" alt="White and pink birthday cake" />
          <img src="/images/pink-birthday-cake.png" alt="Pink birthday cake with floral icing" />
        </div>
      </section>

      <section className="section split-section">
        <div>
          <p className="eyebrow">Book TreatHouse</p>
          <h2>Tell us what you are planning.</h2>
          <p>
            Share your order, event date, preferred service, and delivery or pickup needs. We will follow up with
            availability and next steps.
          </p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
