import "../styles/navbar.css";

const navigationItems = [
  { id: "home", label: "Home" },
  { id: "bakery", label: "Bakery" },
  { id: "restaurant", label: "Restaurant" },
  { id: "events", label: "Events" },
];

export default function Navbar({ currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <button
          className="brand"
          type="button"
          onClick={() => onNavigate("home")}
          aria-label="Go to TreatHouse home"
        >
          <img src="/images/treathouse-logo.png" alt="" />
          <span>TreatHouse</span>
        </button>

        <div className="nav-links">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={currentPage === item.id ? "nav-link active" : "nav-link"}
              type="button"
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
