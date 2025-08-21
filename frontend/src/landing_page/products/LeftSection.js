import React from 'react';

function LeftSection({imageUrl , productName , productDescription , tryDemo , learnMore , googlePlay , appStore}) {
    return ( 
        <>
        <div className='container mt-5'>
            <div className='row mt-5'>
                <div className='col-lg-6 mt-5 p-4'>
                    <img src={imageUrl} alt='image not found' className='img-fluid'/>
                </div>
                <div className='col-lg-6 mt-5 p-5'>
                    <h1>{productName}</h1>
                    <p className='text-muted'>{productDescription}</p>
                   <div style={{fontSize : '0.9rem'}}>
                     <a href='#' style={{textDecoration : 'none'}}>{tryDemo} <i class="fa-solid fa-right-long"></i></a>
                     <a href='#' style={{textDecoration : 'none'}} className='mx-5'>{learnMore} <i class="fa-solid fa-right-long"></i></a> 
                   </div>
                    <div className='mt-4'>
                         <a href='#'><img src={googlePlay} className='img-fluid mx-2'/>
                     <a href='#'><img src={appStore} className='img-fluid'/></a></a>
                    </div>
                </div>
            </div>
        </div>
        </>
     );
}

export default LeftSection;