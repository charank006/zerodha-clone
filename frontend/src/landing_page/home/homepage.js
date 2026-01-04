import React from 'react';
import Hero from './hero';
import Awards from './awards';
import Education from './education';
import Stats from './stat';
import Pricing from './pricing';


import OpenAccount from '../support/openaccount';


function Homepage() {
    return (
        <>
            
            <Hero />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />
            
        </>
    );
}

export default Homepage;