import React from 'react';

function Team() {
    return (
        <>
            <div className='container m-5'>
                <div className='row border-top'>
                    <h1 className='fs-2 text-center mt-5 p-5'>People</h1>
                </div>
                <div className='row'>
                    <div className='col-lg-6 p-5 lh-lg fs-6 text-center'>
                        <img src='media/images/images/Developer.jpeg' className='w-75 rounded-circle img-fluid' />
                        <h1 className='fs-5 mt-4 text-muted'>Muhammad Aliyan</h1>
                        <h1 className='fs-6 text-muted mt-3'>Full Stack Developer</h1>

                    </div>
                    <div className='col-lg-6 p-5' style={{fontSize : '0.9rem' , lineHeight : '1.7rem'}}>
                        <p className='text-muted'>
                            Hello Everyone i am Muhammad Aliyan. A skilled Full Stack Developer with expertise in HTML, CSS, JavaScript, React, Next.js, Node.js, Express, and databases like MongoDB and SQL. He builds responsive, high-performance web applications that blend functionality with a great user experience.
                            <a href='https://github.com/aliyanaslam1?tab=repositories'>
                                <i
                                    className="fa-brands fa-github"
                                    style={{ transition: 'transform 0.3s ease' }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                ></i>
                            </a>
                        </p>

                        <p className='text-muted mt-4'>
                            With a strong grasp of DSA, OOP, DBMS, and Operating Systems, he designs clean, efficient, and maintainable solutions. His focus is on writing optimized code that meets industry standards while ensuring scalability and reliability.
                        </p>
                        <p className='text-muted mt-4'> I am a Computer Science graduate, I combines academic knowledge with practical skills to deliver impactful projects. He is driven by a passion for learning new technologies and contributing to innovative software solutions. <a href='https://www.linkedin.com/in/muhammad-aliyan-67834b356/'><i class="fa-brands fa-linkedin" style={{ transition: 'transform 0.8s ease' }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}></i></a> </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Team;