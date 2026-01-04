import React from "react";
import Hero from "./hero";
import Brokerage from "./brokerage";
import OpenAccount from '../support/openaccount';

function PricingPage() {
  return (
    <>
      <Hero />
      <OpenAccount />
      <Brokerage />
    </>
  );
}

export default PricingPage;