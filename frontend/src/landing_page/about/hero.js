import React from "react";

function Hero() {
  return (
    <>
      <div className="hero-container mb-f mt-5" style={{ padding: "4rem 2rem" }}>
        <h1
          className="hero-title text-muted fs-3"
          style={{ fontSize: "2.5rem", marginTop: "1rem", textAlign: "center" }}
        >
          We pioneered the discount broking model in India.
          <br />
          Now, we are breaking ground with our technology.
        </h1></div>
         <div className="container my-5">

      {/* Centered content wrapper */}
      <div className="row justify-content-center">
        <div className="col-lg-10">

          {/* Thin divider */}
          <div className="d-flex justify-content-center mb-5">
            <div style={{ width: "100%", height: "0.5px", backgroundColor: "#ddd" }}></div>
          </div>

          {/* Content */}
          <div className="row">
            {/* Left Column */}
            <div className="col-md-6 pe-md-4">
              <p>
                We kick-started operations on the 15th of August, 2010 with the goal of
                breaking all barriers that traders and investors face in India in terms
                of cost, support, and technology. We named the company Zerodha, a
                combination of Zero and "Rodha", the Sanskrit word for barrier.
              </p>

              <p>
                Today, our disruptive pricing models and in-house technology have made
                us the biggest stock broker in India.
              </p>

              <p>
                Over 1.6+ crore clients place billions of orders every year through our
                powerful ecosystem of investment platforms, contributing over 15% of
                all Indian retail trading volumes.
              </p>
            </div>

            {/* Right Column */}
            <div className="col-md-6 ps-md-4">
              <p>
                In addition, we run a number of popular open online educational and
                community initiatives to empower retail traders and investors.
              </p>

              <p>
                <span className="text-primary">Rainmatter</span>, our fintech fund and
                incubator, has invested in several fintech startups with the goal of
                growing the Indian capital markets.
              </p>

              <p>
                And yet, we are always up to something new every day. Catch up on the
                latest updates on our <span className="text-primary">blog</span> or see
                what the media is <span className="text-primary">saying about us</span>{" "}
                or learn more about our business and product{" "}
                <span className="text-primary">philosophies</span>.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>

      

    </>
  );
}

export default Hero;
