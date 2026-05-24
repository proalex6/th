export default function Card({ title, description, action }) {
  return (
    <article className="service-card">
      <h3>{title}</h3>
      <p>{description}</p>
      {action ? <span>{action}</span> : null}
    </article>
  );
}
