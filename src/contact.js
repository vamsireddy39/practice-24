import React, { useEffect } from 'react';
import Layout from './Layout';
import './contact.css';

export default function Contact() {
    useEffect(() => {
        // Scroll to the top of the page when the Contact component mounts
        window.scrollTo(0, 0);
    }, []); // Runs only on component mount

    return (
        <Layout>
            <section className="contact-area content1">
                <div className="custom-container">
                    <div className="custom-row">
                        <div className="contact-form-wrap">
                            <div className="contact-form-body">
                                <h5 className="section-subtitle">Contact</h5>
                                <h1 className="section-title">Let's get in touch</h1>
                                <p>
                                    You can reach us anytime via{' '}
                                    <a href="mailto:contact@lakshya-soft.com">contact@lakshya-soft.com</a>
                                </p>
                                <form action="assets/mail/contact.php" method="POST" className="contact-form">
                                    <div className="input-row">
                                        <div className="input-group">
                                            <label htmlFor="first_name">First Name</label>
                                            <input id="first_name" type="text" name="first_name" placeholder="First Name" />
                                        </div>
                                        <div className="input-group">
                                            <label htmlFor="last_name">Last Name</label>
                                            <input id="last_name" type="text" name="last_name" placeholder="Last Name" />
                                        </div>
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group">
                                            <label htmlFor="email">Email</label>
                                            <input type="email" id="email" name="email" placeholder="Your Email" />
                                        </div>
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group phone-number">
                                            <select className="number-prefix">
                                                <option value="in">IN</option>
                                                <option value="uk">UK</option>
                                                <option value="us">US</option>
                                            </select>
                                            <label htmlFor="phone_number">Phone Number</label>
                                            <input
                                                id="phone_number"
                                                type="text"
                                                name="phone_number"
                                                placeholder="Your Number"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label htmlFor="country">Country</label>
                                            <input type="text" id="homeland" name="country" placeholder="Your Country" />
                                        </div>
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group">
                                            <label htmlFor="message">Message</label>
                                            <textarea name="message" id="message" placeholder="Leave us a message...."></textarea>
                                        </div>
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group input-checkbox">
                                            <input type="checkbox" id="privacy_policy_accept" />
                                            <label htmlFor="privacy_policy_accept">
                                                You agree to our <a href="#">terms and conditions.</a>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group">
                                            <button id="submit" className="theme-btn">
                                                Get Started
                                            </button>
                                        </div>
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group alert-notification">
                                            <div id="alert-message" className="alert-msg"></div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="contact-experience">
                            <ul>
                                <li>
                                    <h1>
                                        9+ <span>Years</span>
                                    </h1>
                                    <p>Field Experience</p>
                                </li>
                                <li>
                                    <h1>
                                        350+ <span>Projects</span>
                                    </h1>
                                    <p>Done Around the World</p>
                                </li>
                                <li>
                                    <h1>99%</h1>
                                    <p>Client Satisfaction</p>
                                </li>
                                <li>
                                    <h1>
                                        2015<span>Year</span>
                                    </h1>
                                    <p>Established On</p>
                                </li>
                                <li>
                                    <h1>
                                        2 <span>Mins</span>
                                    </h1>
                                    <p>Response Time</p>
                                </li>
                            </ul>
                        </div>

                        <div className="contact-infos">
                            <div className="contact-infos-inner">
                                <div className="contact-info">
                                    <img src="./assets/imgs/support-icon.svg" alt="Support" />
                                    <h3>Contact Info</h3>
                                    <p>
                                        +91-8143233244<br />
                                        contact@lakshya-soft.com
                                    </p>
                                </div>
                                <div className="contact-office-info contact-info">
                                    <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                    <h3>Visit our office</h3>
                                    <p>
                                        LAKSHYA SOFTWARE TECHNOLOGIES PRIVATE LIMITED, DNO 1-89/A/7, PLOT NO 7, 3RD FLOOR,
                                        TRENDZ AXIS, HYDERABAD, MADHAPUR, SERILINGAMPALLY, RANGAREDDY, Telangana, 500081.
                                    </p>
                                </div>

                                <ul className="contact-social-links">
                                    <li>
                                        <a href="#">
                                            <i className="iconoir-dribbble"></i> Dribbble
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <i className="iconoir-twitter"></i> Twitter
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <i className="iconoir-instagram"></i> Instagram
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            <i className="iconoir-linkedin"></i> LinkedIn
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <section>
                    <div className="custom-container mt-5">
                        <div className="row">
                            <div className="col-lg-4">
                                <div className="bgcolor text-center p-4">
                                    <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                    <p className="text-center">
                                        USA Office:
                                        <br />
                                        Lakshya Software Technologies LLC.
                                        <br />
                                        39111 6 mile rd<br/>Ste 503, Livonia
                                        <br />
                                        MI 48152
                                        <br />
                                        connectusa@lakshya-soft.com
                                    </p>
                                </div>
                            </div>

                            <div className="col-lg-4">
                                <div className="bgcolor text-center p-4">
                                    <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                    <p>
                                        UAE Office:
                                        <br />
                                        Lakshya Software Technologies
                                        <br />
                                        79A Street Villa no : 12
                                        <br />
                                        Al Satwa - Dubai
                                        <br />
                                        connectuae@lakshya-soft.com
                                        <br />
                                        +975 0563976434
                                    </p>
                                </div>
                            </div>

                            <div className="col-lg-4">
                                <div className="bgcolor text-center p-4">
                                    <img src="./assets/imgs/map-icon.svg" alt="Map" />
                                    <p>
                                        UK Office:
                                        <br />
                                        Lakshya Software Technologies
                                        <br />
                                        Brentwood <br/>London <br/>U.K
                                        <br />
                                        +44-7342394160 (UK)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </section>
        </Layout>
    );
}
