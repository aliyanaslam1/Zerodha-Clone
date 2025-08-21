import homeHero from '../../assets/images/homeHero.png';

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row">
        <img src='media/images/images/homeHero.png' alt="Hero" className='mb-5 img-fluid' />

        <h1 className='text-center mb-4 mt-5'>Invest In Everything</h1>
        <p className='text-center mb-4 fs-5 opacity-75'>Online platform to invest in stocks,derivatives,mutual funds,and more</p>
        <div className='d-flex justify-content-center'>
            <button className='btn btn-primary w-auto mb-4 px-5 py-2 fs-5'>Signup now</button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
