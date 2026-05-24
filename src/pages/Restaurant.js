import Hero from "../components/Hero";

export default function Restaurant() {
  return (
    <>
      <Hero
        title="TreatHouse Restaurant"
        subtitle="Fine dining, seasonal menus, and chef specials served in a welcoming setting."
      />

      <section className="section menu-list">
        <div>
          <p className="eyebrow">Dining</p>
          <h2>Built for relaxed meals and special visits.</h2>
        </div>
        <ul>
          <li>Chef specials and seasonal plates</li>
          <li>Family meals and private table reservations</li>
          <li>Fresh desserts from the TreatHouse bakery</li>
        </ul>
      </section>
    </>
  );
}
