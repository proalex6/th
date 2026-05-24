import Hero from "../components/Hero";
import Card from "../components/Card";

const eventServices = [
  {
    title: "Catering",
    description: "Curated menus, pastries, cakes, and small chops for private and corporate events.",
  },
  {
    title: "Dessert Tables",
    description: "Styled dessert stations with custom cakes, cupcakes, pastries, and branded treats.",
  },
  {
    title: "Planning Support",
    description: "Practical food service guidance for birthdays, weddings, launches, and celebrations.",
  },
];

export default function Events() {
  return (
    <>
      <Hero
        title="TreatHouse Events"
        subtitle="Catering and event support for gatherings that deserve careful food, presentation, and timing."
      />

      <section className="section">
        <div className="service-grid">
          {eventServices.map((service) => (
            <Card key={service.title} {...service} />
          ))}
        </div>
      </section>
    </>
  );
}
