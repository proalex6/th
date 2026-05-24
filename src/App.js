import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Restaurant from "./pages/Restaurant";
import Events from "./pages/Events";
import Bakery from "./pages/Bakery";

const pages = {
  home: Home,
  bakery: Bakery,
  restaurant: Restaurant,
  events: Events,
};

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const Page = pages[currentPage];

  return (
    <div className="app-shell">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        <Page />
      </main>
      <Footer />
    </div>
  );
}

export default App;
