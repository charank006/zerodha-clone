import React from "react";

function hero() {
  return (
    <div
      className="hero-section text-muted"
      style={{ textAlign: "center", padding: "2.5rem", marginBottom: "2rem" }}
    >
      <div className="hero-image">
        <img
          src="/images/homeHero.png"
          alt="Hero"
          style={{ width: "75%", height: "75%" }}
        />
      </div>
      <h1
        className="hero-title"
        style={{ fontSize: "2rem", marginTop: "1rem" }}
      >
        Invest in everything
      </h1>
      <p
        className="hero-subtitle"
        style={{ fontSize: "1.5rem", marginTop: "0.5rem" }}
      >
        Online platform to invest in stocks, derivatives, mutual funds, ETFs,
        bonds, and more
      </p>
      <button
        className="hero-button"
        style={{
          marginTop: "1.5rem",
          padding: "0.75rem 4rem",
          fontSize: "1.2rem",
          backgroundColor: "#2f84e0ff",
          color: "#fff",
          border: "none",
          borderRadius: "0.25rem",
          cursor: "pointer",
        }}
      >
        Sign Up for free
      </button>
    </div>
  );
}

export default hero;
