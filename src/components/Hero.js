export default function Hero({ title, subtitle }) {
  return (
    <section className="hero" style={{ "--hero-image": "url('/images/birthday-cake-white-pink.png')" }}>
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow">Freshly made in Edo</p>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
