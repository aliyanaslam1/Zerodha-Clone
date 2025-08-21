import React from 'react';

function Pricing() {
    return (  
        <div className='container'>
            <div className='row mt-5'>
            <div className='col-lg-4 mt-5 mb-5'>
                <h1 className='mb-3'>Unbeatable pricing</h1>
                <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                <a href="#" style={{textDecoration : 'none'}}>See pricing <i class="fa-solid fa-right-long"></i></a>
            </div>
            <div className='col-lg-2'></div>
            <div className='col-lg-6 mt-5 mb-5'>
                <div className='row'>
                    <div className='col-lg-6 border p-4 text-center'>
                        <h1 className='lh-lg'>Rs. 0</h1>
                        <p>Free equity delivery and direct mutual funds</p>
                    </div>
                    <div className='col-lg-6 border p-4 text-center'>
                        <h1 className='lh-lg'>Rs. 20</h1>
                        <p>Intraday and F&O</p>
                    </div>
                </div>
            </div>
            </div>
        </div>
    );
}

export default Pricing;

