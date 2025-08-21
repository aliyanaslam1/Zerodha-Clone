import React from 'react';

function BrokerAge() {
    return (
        <>
            <div className='container'>
                <div className='row mt-5 border-top '>
                    <div className='col-lg-8 p-4 mt-5'>
                       <a href='#' style={{textDecoration:'none'}}><h1 className='text-center fs-4' style={{color : '#33A1E0'}}>Brokerage Calculator</h1></a>
                        <div className='text-muted p-3' style={{fontSize : "0.8rem" , lineHeight : '2.3rem'}}>
                            <ul>
                                <li>Call & Trade and RMS auto-squareoff: Additional charges of 250 + GST per order.</li>
                                <li>Digital contract notes will be sent via e-mail.</li>
                                <li>Physical copies of contract notes, if required, shall be charged 220 per contract note. Courier charges apply.</li>
                                <li>For NRI account (non-PIS): 0.5% or 100 per executed order for equity (whichever is lower).</li>
                                <li>For NRI account (PIS): 0.5% or 200 per executed order for equity (whichever is lower).</li>
                                <li>If the account is in debit balance, any order placed will be charged 240 per executed order instead of 220 per executed order.</li>
                            </ul>

                        </div>
                    </div>
                    <div className='col-lg-4 p-4 mt-5'>
                       <a href='#' style={{textDecoration:'none'}}><h1 className='fs-4' style={{color : '#33A1E0'}}>List of Charges</h1></a>
                    </div>
                </div>
            </div>
        </>
    );
}

export default BrokerAge;