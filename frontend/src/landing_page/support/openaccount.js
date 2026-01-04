import React from "react";

function OpenAccount() {
  return (
    <div
      className="OA text-muted"
      style={{ textAlign: "center", padding: "2.5rem", marginBottom: "2rem" }}
    >
      <h1
        className="hero-title"
        style={{ fontSize: "2rem", marginTop: "1rem" }}
      >
        Open a Zerodha account
      </h1>
      <br />
      <p
        className="hero-subtitle"
        style={{ fontSize: "1.5rem", marginTop: "0.5rem" }}
      >
        Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O
        trades.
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

export default OpenAccount;
