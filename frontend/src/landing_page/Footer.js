import './footer.css';

function Footer() {
    return (
        <div className='container-fluid footer-links border-top' style={{backgroundColor : "#FBFBFB"}}>
            <div className='row p-5'>
                <div className='col-lg-3 mb-5'>
                    <img src='media/images/images/logo.svg' className='w-50' />
                    <p className='mt-3'> &copy; 2010 - 2024, Not Zerodha Broking Ltd.All rights reserved.</p>
                </div>
                <div className='col-lg-3 mb-5'>
                    <p>Company</p>
                    <a href="" className='lh-lg text-muted'>About</a> <br/>
                    <a href="" className='lh-lg text-muted'>Contact</a> <br/>
                    <a href="" className='lh- text-muted'>Pricing</a><br/>
                    <a href="" className='lh-lg text-muted'>Referral programme</a><br/>
                    <a href="" className='lh-lg text-muted'>Careers</a><br/>
                    <a href="" className='lh-lg text-muted'>Zerodha.tech</a><br/>
                    <a href="" className='lh-lg text-muted'>Press & media</a><br/>
                    <a href="" className='lh-lg text-muted'>Zerodha cares (CSR)</a><br/>
                </div>
                <div className='col-lg-3 mb-5'>
                    <p>Support</p>
                    <a href='' className='lh-lg text-muted'>Support portal</a><br/>
                    <a href='' className='lh-lg text-muted'>Z-Connect blog</a><br/>
                    <a href='' className='lh-lg text-muted'>List of charges</a><br/>
                    <a href='' className='lh-lg text-muted'>Downloads & resources</a><br/>
                </div>
                <div className='col-lg-3 mb-5'>
                    <p>Account</p>
                    <a href="" className='lh-lg text-muted'>Open an account</a><br/>
                    <a href="" className='lh-lg text-muted'>Fund transfer</a><br/>
                    <a href="" className='lh-lg text-muted'>60 day challenge</a><br/>
                </div>
                <p className='text-muted'>
                Zerodha Broking Ltd.: Member of NSE & BSE | SEBI Registration No.: INZ000031633. CDSL: Depository services through Zerodha Securities Pvt. Ltd. | SEBI Registration No.: IN-DP-100-2015. Commodity trading through Zerodha Commodities Pvt. Ltd. | MCX Member Code: 46025 | SEBI Registration No.: INZ000038238. Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P. Nagar 4th Phase, Bengaluru – 560078, Karnataka, India. For any complaints pertaining to securities broking, please write to complaints@zerodha.com; for DP-related grievances, contact dp@zerodha.com. 
                </p>
                <p className='text-muted'>
                Procedure to file a complaint on SEBI SCORES: Register on the SCORES portal <a href='https://scores.sebi.gov.in'>(https://scores.sebi.gov.in)</a>. Mandatory details for filing complaints: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective communication, speedy redressal of grievances.
                </p>
                <p className='text-muted'>
                Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock broker. Receive information of your transactions directly from the Exchange on your mobile/email at the end of the day. Issued in the interest of investors. Investments in the securities market are subject to market risks; read all the related documents carefully before investing.
                </p>

            </div>
        </div>
    );
}

export default Footer;

// ZERODHA
// 2010 - 2024, Not Zerodha Broking Ltd.All rights reserved.
//     in