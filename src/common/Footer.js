import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <div>
    <footer class="footer-area">
    <img src="./assets/imgs/bg-shape-4.svg" alt="Shape" class="animation-slide-right bg-shape" />
    <div class="footer-top">
        <div class="custom-container">
            <div class="custom-row align-items-end justify-content-between">
                <div class="left-content">
                    <a href="index.html" class="logo">
                        <img src="./assets/imgs/lst.png" className='lakshyalogo' alt="Logo" />
                    </a>
                    <p>We provide the expertise and support to <br></br> propel your business forward.</p>
                    <form action="assets/mail/subscribe.php" method="POST" class="subscribe-form">
                        <div class="subscribe-box d-flex">
                            <input type="email" id="email" name="email" placeholder="Enter Your Email" />
                            <button id="submit2" class="theme-btn">Get Started</button>
                        </div>
                      
                        <div class="input-row">
                            <div class="input-group alert-notification">
                                <div id="alert-message-subscribe" class="alert-msg"></div>
                            </div>
                        </div>
                    </form>
                    {/* <div class="footer-clients d-flex align-items-center">
                        <div class="footer-client-img">
                            <img src="./assets/imgs/instalogo.jpg" alt="Youtube" />
                        </div>
                        <div class="footer-client-img">
                            <img src="./assets/imgs/linkedinlogo.png" alt="webflow" />
                        </div>
                        <div class="footer-client-img">
                            <img src="./assets/imgs/fblogo.png" alt="upwork" />
                        </div>
                        <div class="footer-client-img">
                            <img src="./assets/imgs/twitterlogo.png" alt="shopify" />
                        </div>
                    </div> */}
                    <div class="social-icons">
  <a href="https://www.linkedin.com/company/lakshya-software-technologies" target="_blank">
    <i class="bi bi-linkedin"></i>
  </a>
  <a href="https://x.com/LakshyaSoftware?t=U_omGbdaa-M6XiYxEfV24Q&s=09" target="_blank">
  <span class="icon-x">X</span>
  </a>
  <a href="https://www.facebook.com/LakshyaSoftware" target="_blank">
    <i class="bi bi-facebook"></i>
  </a>
  <a href="https://www.instagram.com/lakshyasoftware?igsh=b3B6ZTB2b2k3cHU2" target="_blank">
    <i class="bi bi-instagram"></i>
  </a>
</div>

                </div>

                <div class="right-content">
                    <div class="right-content-inner">
                        <h2>Let’s get started on something great</h2>
                        <p>Our team of IT experts looks forward to meeting with you <br></br> and providing valuable insights tailored to your business.</p>
                        <a href="./contact" class="theme-btn">Get an appointment now</a>

                        {/* <div class="footer-experience d-flex align-items-center">

                            <div class="footer-experience-item">
                                <h1>2 <span>Mins</span></h1>
                                <p>Response Time</p>
                            </div>
                            <div class="footer-experience-item">
                                <h1>99%</h1>
                                <p>Client Satisfaction</p>
                            </div>
                            <div class="footer-experience-item">
                                <h1>22+ <span>Years</span></h1>
                                <p>Field Experience</p>
                            </div>

                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="footer-bottom">
        <div class="custom-container">
            <div class="custom-row">
                <div class="footer-all-links-wrap justify-content-between d-flex">
                    <div class="footer-links">
                        <h3>Services</h3>
                        <ul>
                            <li><a href="./csd">Customized software development </a></li>
                            <li><a href="./crm">Crm implementation</a></li>
                            <li><a href="./erp">ERP implementation</a></li>
                            <li><a href="./bpm">Business Process Management</a></li>
                            <li><a href="service-details.html">Procurement And Supply management</a></li>
                        </ul>
                    </div>
                    <div class="footer-links">
                        <h3>Solutions</h3>
                        <ul>
                            <li><a href="service-details.html">Enterprise Performance management</a></li>
                            <li><a href="service-details.html">Human Capital Management</a></li>
                            <li><a href="service-details.html">Cloud Things</a></li>
                            <li><a href="service-details.html">Crm Solutions</a></li>
                        
                        </ul>
                    </div>
                    <div class="footer-links">
                        <h3>Company</h3>
                        <ul>
                            
                            <li><a href="./aboutus">About Us</a></li>
                            
                            <li><a href="./carrers">Careers</a></li>
                            <li><a href="./contactus">Contact us</a></li>
                            
                        </ul>
                    </div>
                    {/* <div class="footer-links">
                        <h3>Product</h3>
                        <ul>
                            <li><a href="case-studie.html">Case Studies </a></li>
                            <li><a href="pricing.html">Our Pricing</a></li>
                            <li><a href="feature.html">Features</a></li>
                            <li><a href="overview.html">Overview</a></li>
                            <li><a href="new-release.html">New Releases</a></li>
                            <li><a href="solution.html">Solutions</a></li>
                        </ul>
                    </div> */}
                    {/* <div class="footer-links">
                        <h3>Our Fields</h3>
                        <ul>
                            <li><a href="our-field-details.html">Healthcare</a></li>
                            <li><a href="our-field-details.html">Banks</a></li>
                            <li><a href="our-field-details.html">Logistics</a></li>
                            <li><a href="our-field-details.html">Supermarkets</a></li>
                            <li><a href="our-field-details.html">Industries</a></li>
                            <li><a href="our-field-details.html">Hotels</a></li>
                        </ul>
                    </div> */}
                    {/* <div class="footer-links">
                        <h3>Legal</h3>
                        <ul>
                            <li><a href="#">Licenses</a></li>
                            <li><a href="#">Settings</a></li>
                            <li><a href="#">Cookies</a></li>
                            <li><a href="#">Document</a></li>
                            <li><a href="#">Terms</a></li>
                            <li><a href="#">Privacy</a></li>
                        </ul>
                    </div> */}

                </div>

                <div class="footer-contact-info">
                    <div class="footer-contact-info-item">
                        <h4>Location</h4>
                        <p>
                            <a href="tel:+1-455-1482-236">+1-455-1482-236</a> <br></br>
                            <a href="tel:+1-938-740-75556">+1-938-740-7555</a>
                        </p>
                    </div>
                    <div class="footer-contact-info-item">
                        <h4>Mail</h4>
                        <p>
                            <a href="mailto:bluebase@mail.com">bluebase@mail.com</a> <br></br>
                            <a href="mailto:mandrodio@mail.com">mandrodio@mail.com</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="copyright-area">
        <div class="custom-container">
            <div class="custom-row d-flex align-items-center justify-content-between">
                <ul class="social-links d-flex align-items-center">
                    <li><a href="#">
                        <i class="iconoir-dribbble"></i>
                    </a></li>
                    <li><a href="#">
                        <i class="iconoir-twitter"></i>
                    </a></li>
                    <li><a href="#">
                        <i class="iconoir-instagram"></i>
                    </a></li>
                    <li><a href="#">
                        <i class="iconoir-linkedin"></i>
                    </a></li>
                </ul>

                <p>&copy; 2023 All rights reserved by <a href="https://themeforest.net/user/wordpressriver/portfolio">WordpressRiver</a></p>
            </div>
        </div>
    </div>
</footer>

</div>
  )
}
