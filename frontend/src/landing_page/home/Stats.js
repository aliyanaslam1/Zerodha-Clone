import React from 'react';

function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row mt-5'>
                <div className='col-lg-6 col-sm-12 mt-5'>
                    <h1>Trust with confidence</h1>
                    <div className='mt-5'>
                        <h2 className='fs-4'>Customer-first always</h2>
                        <p className='opacity-75'>That's why 1.3+ crore customers trust Zerodha with 23.5+ lakh crores worth of equity investments.all</p>
                    </div>
                    <div className='mt-5'>
                        <h2 className='fs-4'>No spam or gimmicks</h2>
                        <p className='opacity-75'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                    </div>
                    <div className='mt-5'>
                        <h2 className='fs-4'>The Zerodha universe</h2>
                        <p className='opacity-75'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div className='mt-5'>
                        <h2 className='fs-4'>Do better with money</h2>
                        <p className='opacity-75'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                    </div>
                </div>
                <div className='col-lg-6 col-sm-12 mt-5'>
                    <img src='media/images/images/ecosystem.png' style={{width:"95%", height:"95%"}} className='p-4 img-fluid'/>
                    <div className='text-center'>
                        <a href='#' style={{textDecoration : 'none'}}>Explore our products <i class="fa-solid fa-right-long"></i></a>
                    <a href='#'  style={{textDecoration : 'none'}}  className='mx-4'>Try kite demo <i class="fa-solid fa-right-long"></i></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;

