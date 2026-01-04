import React from "react";

function Footer() {
  return (
    <footer className="bg-white border-top pt-5">
      <div className="container">

        
        <div className="row">

          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-primary">ZERODHA</h5>
            <p className="text-muted small">
              © 2010 – 2025, Zerodha Broking Ltd. <br />
              All rights reserved.
            </p>

            <div className="d-flex gap-3">
              <button className="btn btn-link p-0">X</button>
              <button className="btn btn-link p-0">Facebook</button>
              <button className="btn btn-link p-0">Instagram</button>
              <button className="btn btn-link p-0">LinkedIn</button>
            </div>
          </div>

         
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Account</h6>
            {[
              "Open demat account",
              "Minor demat account",
              "NRI demat account",
              "Commodity",
              "Dematerialisation",
              "Fund transfer",
              "MTF",
              "Referral program",
            ].map((item, i) => (
              <button key={i} className="btn btn-link d-block text-start p-0 mb-2">
                {item}
              </button>
            ))}
          </div>

          
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Support</h6>
            {[
              "Contact us",
              "Support portal",
              "How to file a complaint?",
              "Status of your complaints",
              "Bulletin",
              "Circular",
              "Z-Connect blog",
              "Downloads",
            ].map((item, i) => (
              <button key={i} className="btn btn-link d-block text-start p-0 mb-2">
                {item}
              </button>
            ))}
          </div>

          
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Company</h6>
            {[
              "About",
              "Philosophy",
              "Press & media",
              "Careers",
              "Zerodha Cares (CSR)",
              "Zerodha.tech",
              "Open source",
            ].map((item, i) => (
              <button key={i} className="btn btn-link d-block text-start p-0 mb-2">
                {item}
              </button>
            ))}
          </div>

          
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Quick links</h6>
            {[
              "Upcoming IPOs",
              "Brokerage charges",
              "Market holidays",
              "Economic calendar",
              "Calculators",
              "Markets",
              "Sectors",
            ].map((item, i) => (
              <button key={i} className="btn btn-link d-block text-start p-0 mb-2">
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Text */}
        <hr />
        <p className="text-muted small">
          Investments in securities market are subject to market risks, read all
          the related documents carefully before investing.
        </p>

        <div className="d-flex flex-wrap gap-3 small mb-3">
          {[
            "NSE",
            "BSE",
            "MCX",
            "Terms & conditions",
            "Policies & procedures",
            "Privacy policy",
            "Disclosure",
            "Investor charter",
          ].map((item, i) => (
            <button key={i} className="btn btn-link p-0">
              {item}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
