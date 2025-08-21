import React from 'react';

function Hero() {
    return (
        <>
       <div className='container border-bottom'>
          <div className='text-center mt-5 lh-lg'>
            <h1 className='fs-2 m-3'>Technology</h1>
            <h3 className='fs-5 text-muted m-3'>Sleek, modern and intuitive trading platforms</h3>
            <p className='m-3 mb-5'>Checkout out investments offerings <a href='#' style={{ textDecoration: 'none' }}><i class="fa-solid fa-right-long"></i></a></p>
          </div>
       </div>
        </>
      );
}

export default Hero;