import React from 'react';

function Hero() {
    return (
        <>
            <div className='container'>
                <div className='row mt-5'>
                    <div className='text-center border-bottom'>
                        <h1 className='fs-2 mb-4'>Pricing</h1>
                        <h3 className='text-muted fs-5 mb-5'>Free equity investments and flat Rs.20 traday and F&O trades</h3>
                    </div>
                    <div className='col-lg-4 mt-5'>
                        <img src='media\images\images\pricingEquity.svg' className='img-fluid' />
                        <div className='text-center'>
                            <h2 className='fs-3'>Free equity delivery</h2>
                            <p style={{fontSize:"0.9rem"}} className='text-muted mt-3'>All equity delivery investments (NSE, BSE), are absolutely free 20 brokerage.</p>
                        </div>
                    </div>
                    <div className='col-lg-4 mt-5'>
                        <img src='media\images\images\intradayTrades.svg' className='img-fluid' />
                        <div className='text-center'>
                            <h2 className='fs-3'>Intraday and F&O trades</h2>
                            <p style={{fontSize:"0.9rem"}} className='text-muted mt-3'>Flat Rs. 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades</p>

                        </div>
                    </div>
                    <div className='col-lg-4 mt-5'>
                        <img src='media\images\images\pricingEquity.svg' className='img-fluid' />
                        <div className='text-center'>
                            <h2 className='fs-3'>Free direct MF</h2>
                            <p style={{fontSize:"0.9rem"}} className='text-muted mt-3'>All direct mutual fund absolutely free</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Hero;

