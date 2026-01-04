import React from "react";
import { Link } from "react-router-dom";

function pricing() {
  return (
    <div className="container mb-5" paddingTop="3rem" paddingBottom="3rem">
      <div className="row">
        <div className="col-6">
          <h1 className="fs-2">Unbeatable pricing </h1>
          <p
            className=" fs-4"
            style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}
          >
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <Link
            to="/signup"
            className=" fs-4"
            style={{ textDecoration: "none" }}
          >
            See pricing
          </Link>
        </div>
        <div className="col-6">
          <img
            src="/images/pricing0.svg"
            alt="pricing"
            style={{ width: "200px" }}
          />
          <img
            src="/images/pricing0.svg"
            alt="pricing"
            style={{ width: "200px" }}
          />
          <img
            src="/images/intradayTrades.svg"
            alt="pricing"
            style={{ width: "200px" }}
          />
        </div>
      </div>
    </div>
  );
}

export default pricing;
