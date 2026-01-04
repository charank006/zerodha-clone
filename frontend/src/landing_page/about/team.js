import React from "react";

function People() {
  return (
    <div className="container my-5">

      {/* Title */}
      <h2 className="text-center mb-5">People</h2>

      <div className="row justify-content-center align-items-center">

        {/* Image Column */}
        <div className="col-md-4 text-center">
          <img
            src="/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="img-fluid rounded-circle mb-3"
            style={{ maxWidth: "260px" }}
          />
          <h5 className="mt-3">Nithin Kamath</h5>
          <p className="text-muted">Founder, CEO</p>
        </div>

        {/* Text Column */}
        <div className="col-md-6">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee (SMAC)
            and the Market Data Advisory Committee (MDAC).
          </p>

          <p>
            Playing basketball is his zen.
          </p>

          <p>
            Connect on {" "}
            <button type="button" className="btn btn-link p-0 text-primary text-decoration-none">
              Homepage
            </button>{" "}
            / {" "}
            <button type="button" className="btn btn-link p-0 text-primary text-decoration-none">
              TradingQnA
            </button>{" "}
            / {" "}
            <button type="button" className="btn btn-link p-0 text-primary text-decoration-none">
              Twitter
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default People;
