import React from 'react';

function RightSection({imageUrl , productName , productDescription , learnMore}) {
    return ( 
        <>
         <div className='container mt-5'>
            <div className='row mt-5'>
                <div className='col-lg-6 mt-5 p-5'>
                    <h1>{productName}</h1>
                    <p className='text-muted'>{productDescription}</p>
                   <div style={{fontSize : '0.9rem'}}>
                     <a href='#' style={{textDecoration : 'none'}}>{learnMore} <i class="fa-solid fa-right-long"></i></a>
                   </div>
                </div>
                 <div className='col-lg-6 pb-5 px-5'>
                    <img src={imageUrl} alt='image not found' className='img-fluid'/>
                </div>
            </div>
        </div>
        </>
     );
}

export default RightSection;