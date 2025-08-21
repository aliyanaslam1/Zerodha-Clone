import React from 'react';

function Universe() {
    return ( 
        <>
        <div className='container mt-5 mb-5'>
            <div className='row mt-5 text-center'>
                <div className='text-center'>
                    <h1>The Zerodha Universe</h1>
                    <p className='mt-4'>Extend your trading and investment experience even further with our partner platforms</p>
                </div>
                <div className='col-lg-4 p-3 mt-5'>
                    <img src='media/images/images/smallcaseLogo.png' className='img-fluid'/>
                    <p className='text-muted' style={{fontSize : "0.78rem"}}>Thermatic investment platform</p>
                </div>
                <div className='col-lg-4 p-3 mt-5'>
                    <img src='media/images/images/streakLogo.png' style={{width:'45%'}} className='img-fluid'/>
                    <p className='text-muted' style={{fontSize : "0.78rem"}}>Thermatic investment platform</p>
                </div>
                <div className='col-lg-4 p-3 mt-5'>
                    <img src='media\images\images\sensibullLogo.svg' style={{width:'45%'}} className='img-fluid'/>
                    <p className='text-muted' style={{fontSize : "0.78rem"}}>Thermatic investment platform</p>
                </div>
            </div>
            <div className='row text-center'>
                 <div className='col-lg-4 p-3'>
                    <img src='media\images\images\zerodhaFundhouse.png' style={{width:'50%'}} className='img-fluid'/>
                    <p className='text-muted' style={{fontSize : "0.78rem"}}>Thermatic investment platform</p>
                </div>
                <div className='col-lg-4 p-3'>
                    <img src='media\images\images\goldenpiLogo.png'className='w-50 img-fluid'/>
                    <p className='text-muted' style={{fontSize : "0.78rem"}}>Thermatic investment platform</p>
                </div>
                <div className='col-lg-4 p-3'>
                    <img src='media\images\images\dittoLogo.png' className='w-25 img-fluid'/>
                    <p className='text-muted' style={{fontSize : "0.78rem"}}>Thermatic investment platform</p>
                </div>
            </div>
                <div className='row mt-5 mb-5'>
                    <div className='d-flex justify-content-center'>
                        <button className='btn btn-primary w-auto mb-4 px-5 py-2 fs-5'>Signup now</button>
                    </div>
                </div>
        </div>
        </>
     );
}

export default Universe;
