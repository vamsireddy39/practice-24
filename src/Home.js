import React, { useEffect } from 'react';
import Layout from './Layout';
import './Home.css';
import Contact from './contact';

const Home = () => {
    useEffect(() => {
        // Scroll to the top of the page when the Contact component mounts
        window.scrollTo(0, 0);
    }, []); // Runs only on component mount
  return (
    <Layout>
         <section class="hero-empowerment-area content2">
          <div class="custom-container">
            <div class="custom-row align-items-center">
              <div class="hero-empowerment-left-content">
                <h5 class="section-subtitle">EMPOWERMENT</h5>
                <h1 class="section-title fade-in">From concept to code Lakshya leads the way</h1>
                <p>Lakshya Software is a forward-thinking technology company committed to delivering 
                  cutting-edge digital solutions tailored to meet the evolving needs of businesses.
                   Founded on the principles of innovation and precision, Lakshya Software specializes in crafting customized software applications, 
                  from enterprise solutions to mobile and web development.</p>
                <div class="btns-group d-flex">
                  <a href="#" class="theme-btn">Learn More</a>
                  <a href="contact.html" class="theme-btn2">Let's Talk
                    <i class="iconoir-arrow-up-right"></i>
                  </a>
                </div>
              </div>

              <div class="hero-empowerment-right-content">
                <div class="top-content">
                  <img class="desktop fade-in" src="./assets/imgs/bg1-1.png" alt="Empowerment" />
                  <img class="mobile" src="./assets/imgs/bg1.png" alt="Empowerment" />

                  <div class="experience-box simple-shadow bounce-in">
                    <div class="experience-body d-flex align-items-center">
                      <img src="./assets/imgs/icon1.svg" alt="Icon" />

                      <div class="experience-content d-flex align-items-center">
                        <h1>+9</h1>
                        <p>
                          Years
                          <span>Experience</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="bottom-content d-flex">
                  <a href="./team.html" class="our-expert-team-box simple-shadow bounce-in delay-2">
                    <div class="our-expert-team-box-inner d-flex align-items-center">
                      <div class="imgs imgs1 d-flex align-items-center">
                        <img src="./assets/imgs/small-img-4.png" alt="team" />
                        <img src="./assets/imgs/small-img-3.png" alt="team" />
                        <img src="./assets/imgs/small-img-2.png" alt="team" />
                        <img src="./assets/imgs/small-img-1.png" alt="team" />
                      </div>
                      <p>
                        Meet
                        <span>&nbsp;Our Experts</span>
                      </p>
                    </div>
                  </a>

                  <div class="google-reviews-box simple-shadow bounce-in delay-3">
                    <div class="left">
                      <span>Verified by</span>
                      <img src="./assets/imgs/icon2.svg" alt="Google" />
                    </div>
                    <div class="right">
                      <div class="stars d-flex align-items-center">
                        <i class="las la-star"></i>
                        <i class="las la-star"></i>
                        <i class="las la-star"></i>
                        <i class="las la-star"></i>
                        <i class="las la-star"></i>
                      </div>
                      <p>
                        45
                        <span>Reviews</span>
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>
        <section className="client-area">
          <div>
          <h2 class="section-title1">Our Clients</h2>
          </div>
            <div class="clients clients-marquee d-flex align-items-center ">
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/AMD-Symbol.png" alt="Client" />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/Digital-Nirvana-Logo.jpg"  />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/Logo-Atos.jpg" alt="Client" />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/metso_logo_0.png" alt="Client" />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/OIP 1.jpg" alt="Client" />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/OIP.jpg" alt="Client" />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/qualcomm-logo-3.png" alt="Client" />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/R 1.jpg" alt="Client" />
                </div>
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/R.png" alt="Client" />
                </div>
               
                <div class="client-logo simple-shadow">
                    <img src="./assets/imgs/clients/Synopsys-logo.png" alt="Client" />
                </div>
                <div class="client-logo"></div>
            </div>
        </section>
        
        <section class="how-we-do-area">
            <div class="custom-container">
                <div class="custom-row">
                    <img src="./assets/imgs/bg-shape-1.svg" alt="Shape" class="animation-slide-left how-we-do-bg" />
                    <div class="how-we-do-left-content">
                        <div class="top">
                            <h5 class="section-subtitle">Our Model</h5>
                            <h1 class="section-title">How we do</h1>
                            <p>Save time and money with our powerful method.</p>
                        </div>
                        <a href="how-we-do.html" class="theme-btn">
                            Learn More
                            <i class="iconoir-arrow-up-right"></i>
                        </a>
                    </div>
                    <div class="how-we-do-right-content">
                        <div class="how-we-do-items d-flex align-items-center justify-content-center">

                            <div class="how-we-do-card">
                                <div class="circle-shape"></div>
                                <div class="line-shape"></div>

                                <div class="how-we-do-icon">
                                    <img src="./assets/imgs/hwd-icon-1.svg" alt="How we do" />
                                </div>
                                <div class="how-we-do-content">
                                    <h4>Brainstroming</h4>
                                    <p>Ideas</p>
                                </div>
                            </div>

                            <div class="how-we-do-card">
                                <div class="circle-shape"></div>
                                <div class="line-shape"></div>

                                <div class="how-we-do-icon">
                                    <img src="./assets/imgs/hwd-icon-2.svg" alt="How we do" />
                                </div>
                                <div class="how-we-do-content">
                                    <h4>Product</h4>
                                    <p>Design</p>
                                </div>
                            </div>

                            <div class="how-we-do-card">
                                <div class="circle-shape"></div>
                                <div class="line-shape"></div>

                                <div class="how-we-do-icon">
                                    <img src="./assets/imgs/hwd-icon-3.svg" alt="How we do" />
                                </div>
                                <div class="how-we-do-content">
                                    <h4>Front-End</h4>
                                    <p>Development</p>
                                </div>
                            </div>

                        </div>

                        <div class="how-we-do-items d-flex align-items-center justify-content-center">
                            <div class="how-we-do-card">
                                <div class="circle-shape"></div>
                                <div class="line-shape"></div>

                                <div class="how-we-do-icon">
                                    <img src="./assets/imgs/hwd-icon-4.svg" alt="How we do" />
                                </div>
                                <div class="how-we-do-content">
                                    <h4>SEO</h4>
                                    <p>Optimization</p>
                                </div>
                            </div>

                            <div class="how-we-do-card">
                                <div class="circle-shape"></div>
                                <div class="line-shape"></div>

                                <div class="how-we-do-icon">
                                    <img src="./assets/imgs/hwd-icon-5.svg" alt="How we do" />
                                </div>
                                <div class="how-we-do-content">
                                    <h4>Back-End</h4>
                                    <p>Development</p>
                                </div>
                            </div>
                        </div>

                        <div class="how-we-do-items d-flex align-items-center justify-content-center">

                            <div class="how-we-do-card">
                                <div class="circle-shape"></div>
                                <div class="line-shape"></div>

                                <div class="how-we-do-icon">
                                    <img src="./assets/imgs/hwd-icon-6.svg" alt="How we do" />
                                </div>
                                <div class="how-we-do-content">
                                    <h4>Digital</h4>
                                    <p>Marketing</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>


        
        {/* <section class="service-area">
            <div class="custom-container">
                <div class="service-section-header section-header d-flex align-items-end justify-content-between">
                    <div class="left">
                        <h5 class="section-subtitle">WHAT WE’RE OFFERING</h5>
                        <h1 class="section-title">Dealing in all professional <br></br>IT services.</h1>
                    </div>
                    <p>One fundamental aspect of IT services is infrastructure management. This involves the design, implementation, and maintenance of the hardware, software, networks, and servers.</p>
                </div>

                <div class="services-list d-flex">
                    <div class="service-card simple-shadow">
                        <img src="./assets/imgs/service-icon-1.svg" alt="Service Icon" class="service-icon" />
                        <h3><a href="./service-details.html">Services</a></h3>
                        <p>
                        Lakshya Software Technologies offers comprehensive services such as software development, quality assurance, design and support </p>
                    </div>
                    <div class="service-card simple-shadow">
                        <img src="./assets/imgs/service-icon-2.svg" alt="Service Icon" class="service-icon" />
                        <h3><a href="./service-details.html">Solutions</a></h3>
                        <p>Lakshya Software Technologies provides tailored solutions to address specific business challenges, including custom software applications, cloud integration, data management, and digital transformation strategies. </p>
                    </div>
                    <div class="service-card simple-shadow">
                        <img src="./assets/imgs/service-icon-3.svg" alt="Service Icon" class="service-icon" />
                        <h3><a href="./service-details.html">AI &ML</a></h3>
                        <p style={{ fontSize: '16px' }}>
                        Lakshya Software Technologies offers AI and ML solutions to help businesses harness the power of data through predictive analytics, natural language processing, computer vision, and automation</p>
                    </div>
                    <div class="service-card simple-shadow">
                        <img src="./assets/imgs/service-icon-4.svg" alt="Service Icon" class="service-icon" />
                        <h3><a href="./service-details.html">Internet of Things</a></h3>
                        <p style={{ fontSize: '16px' }}>
                        Lakshya Software Technologies provides IoT solutions that connect devices and systems to gather and analyze data in real-time, enabling businesses to improve operational efficiency, enhance decision-making, and create innovative applications for smart homes, industrial automation, and smart cities.</p>
                    </div>
                    <div class="service-card simple-shadow">
                        <span class="service-badge">Free!</span>
                        <img src="./assets/imgs/service-icon-5.svg" alt="Service Icon" class="service-icon" />
                        <h3><a href="./service-details.html">cloud services</a></h3>
                        <p style={{ fontSize: '16px' }}>Lakshya Software Technologies offers cloud services that include cloud migration, infrastructure management, and application hosting, allowing businesses to leverage scalable, secure, and cost-effective solutions for enhanced flexibility, collaboration, and disaster recovery.</p>
                    </div>
                </div>
            </div>
        </section>
 */}

        
        <section class="case-studio-area">
            <div class="custom-container">
                <div class="case-studio-header text-center">
                    <h5 class="section-subtitle">CASE STUDIES</h5>
                    <h1 class="section-title">Detailing of our products</h1>
                </div>


                <div class="case-studio">

                    <ul class="nav nav-pills case-studio-tabs" id="myTab" role="tablist">
                        <li class="nav-item">
                            <button class="nav-link active" id="development-tab" data-bs-toggle="tab"
                             href="#development" role="tab" aria-controls="development" aria-selected="true">Services</button>
                        </li>
                        <li class="nav-item">
                            <button class="nav-link" id="woo_commerce-tab" data-bs-toggle="tab" href="#woo_commerce" 
                            role="tab" aria-controls="woo_commerce" aria-selected="false">Solutions</button>
                        </li>
                        <li class="nav-item">
                            <button class="nav-link" id="crm_solutions-tab" data-bs-toggle="tab" href="#crm_solutions" 
                            role="tab" aria-controls="crm_solutions" aria-selected="false">AI & ML</button>
                        </li>
                        <li class="nav-item">
                            <button class="nav-link" id="web_designing-tab" data-bs-toggle="tab" href="#web_designing"
                             role="tab" aria-controls="web_designing" aria-selected="false">App Development</button>
                        </li>
                        <li class="nav-item">
                            <button class="nav-link" id="it_support-tab" data-bs-toggle="tab" href="#it_support"
                             role="tab" aria-controls="it_support" aria-selected="false">Cloud Services</button>
                        </li>
                    </ul>
                    <div class="tab-content case-studio-tab-content">
                        <div class="tab-pane fade show active" id="development" role="tabpanel" aria-labelledby="development-tab">
                            <div class="case-studio-body d-flex">
                                <div class="left d-flex flex-1">
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">Web Development</a>
                                        <img src="./assets/imgs/case-studio-1-1.jpg" alt="Case Studio" />
                                    </div>
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">Mobile Development</a>
                                        <img src="./assets/imgs/case-studio-2-2.jpg" alt="Case Studio" />
                                    </div>
                                </div>
                                <div class="right">
                                    <div class="case-studio-contents service-card card-h">
                                        <img src="./assets/imgs/service-icon-1.svg" alt="ICON" />
                                        <h3>Services</h3>
                                        <p>
                                        Lakshya Software offers specialized ERM (Enterprise Resource Management), ERP (Enterprise Resource Planning), and BPM (Business Process Management) solutions to help businesses optimize their operations,
                                        streamline workflows, and improve overall efficiency.</p>
                                        <a href="#" class="theme-btn">
                                            <i class="iconoir-arrow-up-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="woo_commerce" role="tabpanel" aria-labelledby="woo_commerce-tab">
                            <div class="case-studio-body d-flex">
                                <div class="left d-flex flex-1">
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">electro.</a>
                                        <img src="./assets/imgs/case-studio-3.jpg" alt="Case Studio" />
                                    </div>
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">Visit Site Now</a>
                                        <img src="./assets/imgs/case-studio-4.jpg" alt="Case Studio" />
                                    </div>
                                </div>
                                <div class="right">
                                    <div class="case-studio-contents service-card card-h">
                                        <img src="./assets/imgs/service-icon-2.svg" alt="ICON" />
                                        <h3>Solutions</h3>
                                        <p>
                                        We provide specializing in custom software development, enterprise solutions, and digital transformation. With expertise in creating scalable applications, 
                                        we empower businesses to optimize their processes through cutting-edge technology.
                                        </p>
                                        <a href="#" class="theme-btn">
                                            <i class="iconoir-arrow-up-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="crm_solutions" role="tabpanel" aria-labelledby="crm_solutions-tab">
                            <div class="case-studio-body d-flex">
                                <div class="left d-flex flex-1">
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">CRM Solutions</a>
                                        <img src="./assets/imgs/case-studio-5.jpg" alt="Case Studio" />
                                    </div>
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">Cloud Services</a>
                                        <img src="./assets/imgs/case-studio-6.jpg" alt="Case Studio" />
                                    </div>
                                </div>
                                <div class="right">
                                    <div class="case-studio-contents service-card card-h">
                                        <img src="./assets/imgs/service-icon-3.svg" alt="ICON" />
                                        <h3>AI & ML</h3>
                                        <p>Lakshya Software offers advanced AI (Artificial Intelligence) and Machine Learning (ML)
                                           Solutions, empowering businesses to leverage data for smarter decision-making and automation.
                                            Our AI/ML services include predictive analytics, natural language processing (NLP), computer vision, and custom algorithm development.</p>
                                        <a href="#" class="theme-btn">
                                            <i class="iconoir-arrow-up-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="web_designing" role="tabpanel" aria-labelledby="web_designing-tab">
                            <div class="case-studio-body d-flex">
                                <div class="left d-flex flex-1">
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">Web Designing</a>
                                        <img src="./assets/imgs/case-studio-7.jpg" alt="Case Studio" />
                                    </div>
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">Mobile Development</a>
                                        <img src="./assets/imgs/case-studio-8.jpg" alt="Case Studio" />
                                    </div>
                                </div>
                                <div class="right">
                                    <div class="case-studio-contents service-card card-h">
                                        <img src="./assets/imgs/service-icon-4.svg" alt="ICON" />
                                        <h3>App Development</h3>
                                        <p>Lakshya Software Technologies is a dynamic IT solutions provider specializing in innovative website and mobile app development. We empower businesses with cutting-edge technology, delivering responsive designs, user-friendly interfaces, and feature-rich applications. Our expertise lies in crafting tailored digital solutions that align with your vision, ensuring
                                            seamless functionality and exceptional performance to drive your success in the digital era.</p>
                                        <a href="#" class="theme-btn">
                                            <i class="iconoir-arrow-up-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="it_support" role="tabpanel" aria-labelledby="it_support-tab">
                            <div class="case-studio-body d-flex">
                                <div class="left d-flex flex-1">
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">IT Support</a>
                                        <img src="./assets/imgs/case-studio-9.jpg" alt="Case Studio" />
                                    </div>
                                    <div class="case-studio-img-card simple-shadow">
                                        <a href="#" class="case-studio-cat">Mobile Development</a>
                                        <img src="./assets/imgs/case-studio-10.jpg" alt="Case Studio" />
                                    </div>
                                </div>
                                <div class="right">
                                    <div class="case-studio-contents service-card card-h">
                                        <img src="./assets/imgs/service-icon-5.svg" alt="ICON" />
                                        <h3>Cloud Services</h3>
                                        <p>
                                        Lakshya Software offers comprehensive Cloud Services, including seamless cloud migration,
                                         infrastructure management, and cloud-native application development.
                                          Our team ensures businesses leverage the scalability, security, and flexibility of cloud platforms like AWS, Azure, and Google Cloud. We also provide cloud optimization and
                                         disaster recovery solutions to maximize performance and ensure business continuity.
                                        </p>
                                        <a href="#" class="theme-btn">
                                            <i class="iconoir-arrow-up-right"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        
        <section class="about-area">
            <div class="custom-container">
                <div class="custom-row justify-content-between align-items-center">
                    <div class="left-content">
                        <h5 class="section-subtitle">CONSULTING EXCELLENCE</h5>
                        <h1 class="section-title">Best pathway to our clients.</h1>
                        <p>Our consulting process begins with a thorough assessment of your current IT infrastructure, workflows, and pain points.</p>
                        <ul>
                            <li>
                                <i class="icon-check las la-check"></i> 24/7 Full Service Support
                            </li>
                            <li>
                                <i class="icon-check las la-check"></i> Immediate Response
                            </li>
                            <li>
                                <i class="icon-check las la-check"></i> Easy to Approach us
                            </li>
                        </ul>
                    </div>

                    <div class="right-content">
                        <div class="about-timeline">

                            <div class="about-timeline-item">
                                <div class="about-timeline-item-inner">
                                    <img src="./assets/imgs/bg-shape-2.svg" alt="Shape" class="line-shape" />
                                    <span class="number">01</span>
                                    <h3>Discovery and Analysis</h3>
                                    <p>Perform a analysis of the client's existing IT systems.</p>
                                </div>
                            </div>
                            <div class="about-timeline-item">
                                <div class="about-timeline-item-inner">
                                    <img src="./assets/imgs/bg-shape-2.svg" alt="Shape" class="line-shape" />
                                    <span class="number">02</span>
                                    <h3>Tailored Solutions</h3>
                                    <p>Develop IT solutions based on the analysis phase.</p>
                                </div>
                            </div>
                            <div class="about-timeline-item">
                                <div class="about-timeline-item-inner">
                                    <img src="./assets/imgs/bg-shape-2.svg" alt="Shape" class="line-shape" />
                                    <span class="number">03</span>
                                    <h3>Deployment and Support</h3>
                                    <p>Regularly communicate with our client to any concern.</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>


        
        {/* <section class="testimonial-area">
            <div class="custom-container">

                <div class="testimonial-slider-wrap">
                    <div class="testimonial-slider swiper">

                        <div class="swiper-wrapper">
                            <div class="swiper-slide testimonial-item">
                                <div class="testimonial-item-body">
                                    <img class="animation-slide-right bg-shape" src="./assets/imgs/bg-shape-3.svg" alt="Shape" />
                                    <span class="platform-name">
                                        <img src="./assets/imgs/icon-linkedin.svg" alt="Icon"/>
                                    </span>
                                    // <h1>Platform helped me to increase my sales and revenue generated by bluebase technologies</h1>
                                    <p>One aspect that sets IT Services apart is their proactive approach to security. In today's digital landscape, protecting our sensitive data is of utmost importance.</p>
                                    <div class="author-box d-flex align-items-center">
                                        <img src="./assets/imgs/testimonial-1.jpg" alt="Testimonial" />
                                        <div class="author-box-content">
                                            <h4>Serana Belluci</h4>
                                            <p>Product Designer</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="swiper-slide testimonial-item">
                                <div class="testimonial-item-body">
                                    <img class="bg-shape" src="./assets/imgs/bg-shape-3.svg" alt="Shape" />
                                    <span class="platform-name">
                                        <img src="./assets/imgs/icon-linkedin.svg" alt="Icon"/>
                                    </span>
                                    <h1>Bluebase give the best service and top customer support. Really like to have more projects with you</h1>
                                    <p>One aspect that sets IT Services apart is their proactive approach to security. In today's digital landscape, protecting our sensitive data is of utmost importance.</p>
                                    <div class="author-box d-flex align-items-center">
                                        <img src="./assets/imgs/testimonial-2.jpeg" alt="Testimonial" />
                                        <div class="author-box-content">
                                            <h4>Megan Clarke</h4>
                                            <p>CEO, Sanlab</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="swiper-slide testimonial-item">
                                <div class="testimonial-item-body">
                                    <img class="bg-shape" src="./assets/imgs/bg-shape-3.svg" alt="Shape" />
                                    <span class="platform-name">
                                        <img src="./assets/imgs/icon-linkedin.svg" alt="Icon"/>
                                    </span>
                                    <h1>We’ve been using bluebase for a few years, It is very simple and easy to approach team and management</h1>
                                    <p>One aspect that sets IT Services apart is their proactive approach to security. In today's digital landscape, protecting our sensitive data is of utmost importance.</p>
                                    <div class="author-box d-flex align-items-center">
                                        <img src="./assets/imgs/testimonial-3.jpeg" alt="Testimonial" />
                                        <div class="author-box-content">
                                            <h4>Rachel Olsem</h4>
                                            <p>Full Stack Developer</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    
                    <div class="swiper-button-prev"><i class="iconoir-arrow-left"></i></div>
                    <div class="swiper-button-next"><i class="iconoir-arrow-right"></i></div>
                </div>

            </div>
        </section> */}


        
        {/* <section class="project-area">
            <div class="custom-container">
                <div class="custom-row justify-content-between">
                    <div class="project-left-details">
                        <h5 class="section-subtitle">PROJECTS</h5>
                        <h1 class="section-title">Showcase of our recognized work
                        </h1>
                        <p>Our collaborative approach ensures that we truly understand our clients unique requirements and challenges.</p>
                        <ul>
                            <li>
                                <i class="las la-check"></i> Managed Services and Products
                            </li>
                            <li>
                                <i class="las la-check"></i> Flexibility and Adaptability
                            </li>
                            <li>
                                <i class="las la-check"></i> Competitive Advantage
                            </li>
                        </ul>
                    </div>

                    <div class="project-right-slider">
                        <div class="project-right-slider-inner">

                            <div class="swiper project-slider">
                                <div class="swiper-wrapper">
                                    <div class="swiper-slide project-item">
                                        <div class="project-item-inner">
                                            <h2><a href="portfolio-details.html">E-commerce <br></br>
                                                platform <br></br>
                                                development.</a></h2>
                                            <img src="./assets/imgs/project-1.png" alt="Project" />
                                        </div>
                                    </div>
                                    <div class="swiper-slide project-item">
                                        <div class="project-item-inner">
                                            <h2><a href="portfolio-details.html">Software as a <br></br>
                                                Service <br></br>
                                                integration</a></h2>
                                            <img src="./assets/imgs/project-2.png" alt="Project" />
                                        </div>
                                    </div>
                                    <div class="swiper-slide project-item">
                                        <div class="project-item-inner">
                                            <h2><a href="portfolio-details.html">Mobile <br></br>
                                                Platform <br></br>
                                            Development</a></h2>
                                            <img src="./assets/imgs/project-3.png" alt="Project" />
                                        </div>
                                    </div>
                                    <div class="swiper-slide project-item">
                                        <div class="project-item-inner">
                                            <h2><a href="portfolio-details.html">
                                                Enter into a <br></br>
                                                Virtual Reality <br></br>
                                                World.</a></h2>
                                            <img src="./assets/imgs/project-4.png" alt="Project" />
                                        </div>
                                    </div>
                                    <div class="swiper-slide project-item">
                                        <div class="project-item-inner">
                                            <h2><a href="portfolio-details.html">
                                                Custom CRM <br></br>
                                                system for a <br></br>
                                                sales team.</a></h2>
                                            <img src="./assets/imgs/project-5-new.png" alt="Project" />
                                        </div>
                                    </div>
                                    <div class="swiper-slide project-item">
                                        <div class="project-item-inner">
                                            <h2><a href="portfolio-details.html">
                                                Wrist App<br></br>
                                              For Your <br></br>
                                                Productivity.</a></h2>
                                            <img src="./assets/imgs/project-6-new.png" alt="Project" />
                                        </div>
                                    </div>
                                </div>
                                <div class="swiper-pagination"></div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section> */}


      
        {/* <section class="news-area">
            <div class="custom-container">
                <div class="section-header d-flex align-items-end justify-content-between">
                    <div class="left">
                        <h5 class="section-subtitle">INTERESTING ARTICLES</h5>
                        <h1 class="section-title">Read daily news about <br></br> startup companies</h1>
                    </div>
                    <p>In today's rapidly evolving world, technology is constantly shaping the way we live and interact. From artificial intelligence and automation to virtual reality, the pace of technological advancements is staggering.</p>
                </div>

                <div class="sticky-news d-flex card-h">
                    <div class="news-img-box">
                        <img src="./assets/imgs/news-1.jpg" alt="News" />
                    </div>
                    <div class="news-content">
                        <h5 class="section-subtitle section-subtitle1">MOBILE DEVELOPMENT</h5>
                        <h1 class="section-title">
                            <a href="blog-details.html">OpenAI launches new alignment division to tackle risks of superintelligent AI</a>
                        </h1>
                        <p>Small UK merchants, businesses, and other enterprises can now use Tap to Pay on service to replace payment terminals at point of sale.</p>
                        <ul>
                            <li>
                                <i class="las la-check"></i> Collaboration Tools
                            </li>
                            <li>
                                <i class="las la-check"></i> Smart Reminders
                            </li>
                        </ul>
                        <a href="blog-details.html" class="theme-btn">
                            <i class="iconoir-arrow-up-right"></i>
                        </a>
                    </div>
                </div>

                <div class="news-items d-flex align-items-start">

                    <div class="news-item card-h">
                        <div class="news-img-box">
                            <img src="./assets/imgs/news-2.jpg" alt="News" />
                        </div>
                        <div class="news-item-body">
                            <h5 class="section-subtitle">WEB DEVELOPMENT</h5>
                            <h1 class="section-title">
                                <a href="./blog-details.html">Bluebase launches Tap to Pay on smartphone for international and domestic business</a>
                            </h1>
                            <p>Small UK merchants, businesses, and other enterprises can now use Tap to Pay on service to replace payment terminals at point of sale.</p>
                            <ul>
                                <li>
                                    <i class="las la-check"></i> Collaboration Tools
                                </li>
                                <li>
                                    <i class="las la-check"></i> Smart Reminders
                                </li>
                                <li>
                                    <i class="las la-check"></i> Requirement
                                </li>
                                <li>
                                    <i class="las la-check"></i> Task Management
                                </li>
                            </ul>
                            <a href="./blog-details.html" class="theme-btn">
                                <i class="iconoir-arrow-up-right"></i>
                            </a>
                        </div>
                    </div>
                    <div class="news-item card-h">
                        <div class="news-img-box">
                            <img src="./assets/imgs/news-3.jpg" alt="News" />
                        </div>
                        <div class="news-item-body">
                            <h5 class="section-subtitle">CLOUD COMPUTING</h5>
                            <h1 class="section-title">
                                <a href="./blog-details.html">Google Bard launches in EU, overcoming data privacy concerns in the region</a>
                            </h1>
                            <p>Small UK merchants, businesses, and other enterprises can now use Tap to Pay on service to replace payment terminals at point of sale.</p>
                            <ul>
                                <li>
                                    <i class="las la-check"></i> Collaboration Tools
                                </li>
                                <li>
                                    <i class="las la-check"></i> Smart Reminders
                                </li>
                                <li>
                                    <i class="las la-check"></i> Requirement
                                </li>
                            </ul>
                            <a href="./blog-details.html" class="theme-btn">
                                <i class="iconoir-arrow-up-right"></i>
                            </a>
                        </div>
                    </div>

                </div>

            </div>
        </section> */}


  
        {/* <section class="feature-area">
            <div class="custom-container">
                <div class="custom-row align-items-center">
                    <div class="feature-left d-flex">
                        <div class="feature-img-card">
                            <h3>Start your <br></br> project from <br></br> your pocket.</h3>
                            <img src="./assets/imgs/feature-img-1.png" alt="Feature" />
                        </div>
                        <div class="feature-img-card">
                            <h3>Available on <br></br> all responsive <br></br> devices.
                            </h3>
                            <img src="./assets/imgs/feature-img-2.png" alt="Feature" />
                        </div>
                    </div>

                    <div class="feature-right">
                        <div class="feature-content">
                            <h5 class="section-subtitle">FEATURED PRODUCT</h5>
                            <h1 class="section-title">Seamless productivity with our new app</h1>
                            <p>Download Slack and experience a new era of organization and accomplishment.</p>
                            <ul>
                                <li>
                                    <i class="las la-check"></i> PPD Development
                                </li>
                                <li>
                                    <i class="las la-check"></i> Easy to Use
                                </li>
                            </ul>
                            <div class="btns-group">
                                <a href="#" class="theme-simple-btn">
                                    <i class="lab la-apple"></i>
                                         Get it on App Store
                                </a>
                                <a href="#" class="theme-simple-btn">
                                    <i class="lab la-google-play"></i>
                                         Get it on Play Store
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section> */}
       {/* <section>
        <Contact/>
       </section>
 */}

      
        
    </Layout>
  );
};

export default Home;
