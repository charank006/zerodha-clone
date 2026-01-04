import React from 'react';
import { Link } from 'react-router-dom';

function education() {
    return ( 
       <div className='container mt-5 mb-5'>
        <div className='row'> 
            <div className='col-6'>
                <img src="/images/education.svg" alt="education" style={{width:"400px"}} />
            </div>
             <div className='col-6'>

                <h1 className='fs-2'>Free and open market education</h1>
                <br />
                <p className='fs-5'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                <Link to="/signup" className=' fs-5' style={{ textDecoration: 'none' }}> Varsity </Link>
                <br /><br />
                <p className='fs-5'>TradingQ&A, the most active trading and investment community in India for all your market related querie.</p>
                <Link to="/signup" className=' fs-5' style={{ textDecoration: 'none' }}> TradingQnA </Link>
             </div>
        </div>
       </div>
     );
}

export default education;