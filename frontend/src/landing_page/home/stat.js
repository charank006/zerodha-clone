import React from 'react';
import { Link } from 'react-router-dom';

function stats() {
    return (
    <div className='container mb-5' paddingTop='3rem' paddingBottom='3rem'>
        <div className='row'>
            <div className='col-6 fs-1' paddingright='4rem' paddingBottom='2rem' style={{ textAlign: 'left' }}>
                <h1 className='fs-2 mb-5'>Trust with confidence</h1>
                
                <h2 className='fs-4'>Customer-first always</h2>
                <p  className= ' fs-5' style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                   That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
                </p>
                <h2 className='fs-4'>No spam or gimmicks</h2>
                <p className= ' fs-5' style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                    No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies..
                </p>
                <h2 className='fs-4'>The Zerodha universe</h2>
                <p className= ' fs-5' style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                    Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
                </p>
                <h2 className='fs-4'>Do better with money</h2>
                <p className= ' fs-5' style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                    With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money</p>
                



            </div>
            
            
            
            <div className='col-6' paddingTop='2rem' style={{ textAlign: 'center' }}>
                <img src="/images/ecosystem.png" alt="stats"  style={{ maxWidth: "100%", width: "auto" }} />
                 <div className='my-5' paddingTop='2rem' style={{ textAlign: 'center' }}>
                <Link to="/signup" className='mx-5 fs-4' style={{ textDecoration: 'none' }}>Explore our products </Link>
                <Link to="/signup" className=' fs-4' style={{ textDecoration: 'none' }}>Try Kite demo </Link>
            </div>
            </div>
            

        </div>

    </div>
       
      );
}

export default stats;