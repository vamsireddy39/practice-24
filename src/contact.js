import React from 'react'
import Layout from './Layout';
import './contact.css'

export default function Contact() {
    return (
        <Layout>
            <section class="contact-area content1">
                <div class="custom-container">
                    <div class="custom-row">
                        <div class="contact-form-wrap">
                            <div class="contact-form-body">
                                <h5 class="section-subtitle">Contact</h5>
                                <h1 class="section-title">Lets get in touch</h1>
                                <p>You can reach us anytime via <a href="mailto:contact@lakshya-soft.com">
                                    contact@lakshya-soft.com</a></p>
                                <form action="assets/mail/contact.php" method="POST" class="contact-form">
                                    <div class="input-row">
                                        <div class="input-group">
                                            <label for="first_name">First Name</label>
                                            <input id="first_name" type="text" name="first_name" placeholder="First Name" />
                                        </div>
                                        <div class="input-group">
                                            <label for="last_name">Last Name</label>
                                            <input id="last_name" type="text" name="last_name" placeholder="Last Name" />
                                        </div>
                                    </div>
                                    <div class="input-row">
                                        <div class="input-group">
                                            <label for="email">Email</label>
                                            <input type="email" id="email" name="email" placeholder="Your Email" />
                                        </div>
                                    </div>
                                    <div class="input-row">
                                        <div class="input-group phone-number">
                                            <select class="number-prefix">
                                                <option value="in">IN</option>
                                                <option value="uk">UK</option>
                                                <option value="us">US</option>

                                            </select>
                                            <label for="phone_number">Phone Number</label>
                                            <input id="phone_number" type="text" name="phone_number" placeholder="Your Number" />
                                        </div>
                                        <div class="input-group">
                                            <label for="country">Country</label>
                                            <input type="text" id="homeland" name="country" placeholder="Your Country" />
                                        </div>
                                    </div>
                                    <div class="input-row">
                                        <div class="input-group">
                                            <label for="message">Message</label>
                                            <textarea name="message" id="message" placeholder="Leave us a message...."></textarea>
                                        </div>
                                    </div>
                                    <div class="input-row">
                                        <div class="input-group input-checkbox">
                                            <input type="checkbox" id="privacy_policy_accept" />
                                            <label for="privacy_policy_accept">
                                                You agree to our <a href="#">terms and conditions.</a></label>
                                        </div>
                                    </div>

                                    <div class="input-row">
                                        <div class="input-group">
                                            <button id="submit" class="theme-btn">Get Started</button>
                                        </div>
                                    </div>

                                    <div class="input-row">
                                        <div class="input-group alert-notification">
                                            <div id="alert-message" class="alert-msg"></div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div class="contact-experience">
                            <ul>
                                <li>
                                    <h1>9+ <span>Years</span></h1>
                                    <p>Field Experience </p>
                                </li>
                                <li>
                                    <h1>350+ <span>Projects</span></h1>
                                    <p>Done Around World </p>
                                </li>
                                <li>
                                    <h1>99%</h1>
                                    <p>Client Satisfaction</p>
                                </li>
                                <li>
                                    <h1>2015<span>Year</span></h1>
                                    <p>Established On</p>
                                </li>
                                <li>
                                    <h1>2 <span>Mins</span></h1>
                                    <p>Response Time</p>
                                </li>
                            </ul>
                        </div>

                        <div class="contact-infos">
                            <div class="contact-infos-inner">
                                <div class="contact-info">
                                    <img src="./assets/imgs/support-icon.svg" alt="Support" />
                                    <h3>Contact Info</h3>
                                    <p>
                                        +91-8143233244<br></br> contact@lakshya-soft.com
                                    </p>
                                </div>
                                <div class="contact-office-info contact-info">
                                    <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                    <h3>Visit our office</h3>
                                    <p>LAKSHYA SOFTWARE TECHNOLOGIES
                                        PRIVATE LIMITED, DNO 1-89/A/7, PLOT NO 7,
                                        3RD FLOOR, , TRENDZ AXIS, HYDERABAD,
                                        MADHAPUR, SERILINGAMPALLY, RANGAREDDY,  Telangana, 500081.</p>
                                </div>

                                <ul class="contact-social-links">
                                    <li>
                                        <a href="#">
                                            <i class="iconoir-dribbble"></i> Dribbble
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <i class="iconoir-twitter"></i> Twitter
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <i class="iconoir-instagram"></i> Instagram
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <i class="iconoir-linkedin"></i> linkedin
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <section>
                   
                    <div class="custom-container  mt-5">
                    <div class="row">
                        <div class="col-lg-4">
                        <div class=" bgcolor text-center p-4">
                                <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                <h3>Visit our office</h3>
                                <p class="text-center">USA Office:<br />
                                    Lakshya Software Technologies LLC.<br />
                                    39111 6 mile rd, Ste 503, Livonia,<br/> MI 48152<br/>

                                    connectusa@lakshya-soft.com</p>
                            </div>
                        </div>

                        <div class="col-lg-4">
                        <div class=" bgcolor text-center p-4">
                                <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                <h3>Visit our office</h3>
                                <p >UAE Office:<br />
                                    Lakshya Software Technologies
                                    79A Street
                                    Villa no : 12
                                    Al Satwa - Dubai

                                    connectuae@lakshya-soft.com
                                    +975 0563976434</p>
                            </div>
                        </div>

                        <div class="col-lg-4">
                            <div class="contact-infos-inner">
                            <div class=" bgcolor text-center p-4">
                                <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                <h3>Visit our office</h3>
                                <p >UK Office:<br />
                                UK Office: Lakshya Software Technologies Brentwood,<br/> London, U.K <br/>  +44-7342394160 (UK)</p>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>

                </section>


            </section>
        </Layout>
    )
}
