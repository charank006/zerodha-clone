import React from "react";

function ProductsHeader() {
  return (
    <div className="container text-center my-5">
      
      <h1 className="fw-normal mb-3" style={{ fontSize: "2.5rem" }}>
        Zerodha Products
      </h1>

      <p className="text-muted fs-5 mb-3">
        Sleek, modern, and intuitive trading platforms
      </p>

      <button
        type="button"
        className="btn btn-link text-primary text-decoration-none fw-medium p-0"
        style={{ fontSize: "1.05rem" }}
        aria-label="Check our investment offerings"
      >
        Check out our investment offerings →
      </button>

    </div>
  );
}

export default ProductsHeader;
