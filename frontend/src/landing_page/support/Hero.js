import React from 'react';

function Hero() {
    return ( 
        <>
         <section className='container-fluid' id='supportHero'>
            <div className='container'>
                <div className='row'>
                        <div className='col-lg-6 p-5' style={{ color: 'white' }}>
                            <h3 style={{ color: 'white' }} className='text-start fs-5'>Support Portal</h3>
                            <h2 className='fs-4 mt-5'>Search for an answer or browse help topics to create a ticket</h2>
                            <input
                                type="text"
                                className="form-control mb-3 p-3 mt-4"
                                placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
                            />
                            <div className="d-flex flex-wrap gap-3">
                                <a href="#" className="text-white text-decoration-underline">
                                    Track account opening
                                </a>
                                <a href="#" className="text-white text-decoration-underline">
                                    Track segment activation
                                </a>
                                <a href="#" className="text-white text-decoration-underline">
                                    Intraday margins
                                </a>
                                <a href="#" className="text-white text-decoration-underline">
                                    Kite user manual
                                </a>
                            </div>
                            
                        </div>
                    <div className='col-lg-6 p-5'>
                        <p className='text-end'><a href='' style={{color : 'white'}}>Track Tickets</a></p>
                         <h5 className="text-white mb-3 mt-5">Featured</h5>
                            <div>
                                <ol className="text-white">
                                    <li className="mb-2">
                                        <a href="#" className="text-white text-decoration-underline">
                                            Current Takeovers and Delisting - January 2024
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="text-white text-decoration-underline">
                                            Latest Intraday leverages - MIS & CO
                                        </a>
                                    </li>
                                </ol>
                            </div>
                    </div>
                </div>
            </div>
         </section>
        </>
     );
}

export default Hero;

