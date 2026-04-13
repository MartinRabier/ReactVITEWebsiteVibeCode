import { useState } from "react";
import Accueil from "./pages/Accueil";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";
import FAQ from "./pages/FAQ";
import "./App.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("accueil");

  const navItems = [
    { id: "page1", label: "Conseils" },
    { id: "page4", label: "Méthodes innovantes" },
    { id: "page3", label: "Comportements à éviter" },
    { id: "page2", label: "Témoignages" },
    { id: "faq",   label: "FAQ" },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case "page1": return <Page1 />;
      case "page2": return <Page2 />;
      case "page3": return <Page3 />;
      case "page4": return <Page4 />;
      case "faq":   return <FAQ />;
      default: return <Accueil onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo" onClick={() => setCurrentPage("accueil")}>
          <span className="logo-icon">◆</span>
          <span className="logo-text">MasterManage</span>
        </div>
        <div className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-btn ${currentPage === item.id ? "active" : ""}`}
              onClick={() => setCurrentPage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}
