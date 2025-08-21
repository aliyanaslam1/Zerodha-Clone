import largestBroker from '../../assets/images/largestBroker.png';
function Awards() {
    return (
        <div className='container mt-5'>
            <div className='row mb-5'>
                <div className='col-lg-6 col-sm-12'>
                     <img src='media/images/images/largestBroker.svg' style={{height : "90%" , width : '90%'}} className='img-fluid'/>
                </div>
                <div className='col-lg-6 p-4 mt-5'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mt-3'>2+ million zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row mb-4 mt-3'>
                        <div className='col-lg-6'>
                            <ul>
                                <li className='lh-lg'>Futures and Options</li>
                                <li className='lh-lg'>Commodity derivatives</li>
                                <li className='lh-lg'>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-lg-6'>
                             <ul>
                                <li className='lh-lg'>Stocks & IPOs</li>
                                <li className='lh-lg'>Direct mutual funds</li>
                                <li className='lh-lg'>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src='media\images\images\pressLogos.png' style={{width:"90%"}} className='img-fluid'/>
                </div>
            </div>
        </div>
    );
}

export default Awards;
