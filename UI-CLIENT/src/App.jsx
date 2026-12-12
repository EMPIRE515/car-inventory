import React, { useState, useEffect } from "react";
import Car from "./component/car";


const App = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch("/api/v1/cars")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : data.cars || data.data || [];
        setCars(list);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load vehicles right now.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredCars = cars.filter((car) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      String(car.make || "").toLowerCase().includes(q) ||
      String(car.model || "").toLowerCase().includes(q) ||
      String(car.year || "").toLowerCase().includes(q)
    );
  });

  const avgPrice =
    cars.length > 0
      ? Math.round(
          cars.reduce((sum, item) => sum + Number(item.price || 0), 0) /
            cars.length
        ).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        })
      : "$0";

  return (
    <div className="app-shell">
      {/* Top Welcome Header Bar */}
      <header className="top-header">
        <div className="container top-header__inner">
          <p className="welcome-badge">
            Welcome to the Car Inventory App — Live Fleet &amp; Listings
          </p>
          <span className="status-pill">API v1 Connected</span>
        </div>
      </header>

      {/* Sticky Navigation */}
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="container navbar__inner">
          <a href="#top" className="brand">
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__name">FleetPulse</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="nav-toggle__line" />
            <span className="nav-toggle__line" />
            <span className="nav-toggle__line" />
          </button>

          <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            <a href="#hero" onClick={() => setMenuOpen(false)}>
              Overview
            </a>
            <a href="#inventory" onClick={() => setMenuOpen(false)}>
              Inventory
            </a>
            <a
              href="#inventory"
              className="nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Browse Cars
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow">Vehicle Management &amp; Showcase</p>
            <h1 className="hero__title">
              Welcome to the <span>Car Inventory App</span>
            </h1>
            <p className="hero__subtitle">
              Inspect available vehicles, compare model years and pricing, and
              manage live records pulled straight from your backend API.
            </p>

            <div className="hero__actions">
              <a href="#inventory" className="btn btn--primary">
                Explore Inventory
              </a>
              <label className="search-box">
                <span className="sr-only">Filter cars by make, model, or year</span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by make, model, or year..."
                  className="search-box__input"
                />
              </label>
            </div>
          </div>

          <aside className="hero__stats" aria-label="Inventory Summary">
            <div className="stat-card">
              <span className="stat-card__label">Total Vehicles</span>
              <strong className="stat-card__value">{cars.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Average Price</span>
              <strong className="stat-card__value">{avgPrice}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Showing Results</span>
              <strong className="stat-card__value">{filteredCars.length}</strong>
            </div>
          </aside>
        </div>
      </section>

      {/* Main Inventory Section */}
      <main id="inventory" className="main-section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-head__title">Available Vehicles</h2>
              <p className="section-head__sub">
                {searchQuery
                  ? `Filtered results for "${searchQuery}"`
                  : "All active vehicles currently in stock"}
              </p>
            </div>
            {searchQuery && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setSearchQuery("")}
              >
                Clear Filter
              </button>
            )}
          </div>

          {loading && (
            <div className="state-box">
              <p>Loading vehicle inventory...</p>
            </div>
          )}

          {!loading && error && (
            <div className="state-box state-box--error">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && filteredCars.length === 0 && (
            <div className="state-box">
              <p>No matching cars found.</p>
            </div>
          )}

          {!loading && !error && filteredCars.length > 0 && (
            <ul className="car-grid">
              {filteredCars.map((car, index) => (
                <Car key={car.id ?? car._id ?? index} {...car} />
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;