import React from "react";

function NotFound() {
  return (
    <div
      className="OA text-muted"
      style={{ textAlign: "center", padding: "2.5rem", marginBottom: "2rem" }}
    >
      <h1
        className="hero-title"
        style={{ fontSize: "2rem", marginTop: "1rem" }}
      >
        404, Page Not Found
      </h1>
      <br />
      <p
        className="hero-subtitle"
        style={{ fontSize: "1.5rem", marginTop: "0.5rem" }}
      >
       Platform not found, the page you are looking for does not exist.
      </p>
    </div>
  );
}

export default NotFound;
