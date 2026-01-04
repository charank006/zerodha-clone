import React from "react";

function Awards() {
  return (
    <div
      className="awardsec"
      style={{ marginTop: "3rem", marginBottom: "4em", paddingBottom: "5em" }}
    >
      <div className="row">
        <div
          className="col-6"
          paddingLeft="2rem"
          style={{ textAlign: "center" }}
        >
          <img src="/images/largestBroker.svg" alt="Awards" />
        </div>

        <div className="col-6" paddingright="2rem" paddingbottom="2rem">
          <h1> Largest Broker in India </h1>
          <p font-size="3rem" font-weight="bold">
            Z1 is the largest broker in India with over 10 million registered
            users and more than 5 million active traders.
          </p>
          <br />
          <div
            className="row"
            paddingtop="2rem"
            style={{ textAlign: "left", marginTop: "1.5rem" }}
          >
            <div className="col-6">
              <ul>
                <li>Futures and Options</li>
                <br />
                <li>Commodity Derivatives</li>
                <br />
                <li>Currency Derivatives</li>
                <br />
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>Stocks and IPOs</li>
                <br />
                <li>Direct Mutual Funds</li>
                <br />
                <li>Bonds and Gains</li>
                <br />
              </ul>
            </div>
          </div>

          <img
            src="/images/pressLogos.png"
            alt="press Logos"
            style={{ marginTop: "1.5rem", width: "80%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
