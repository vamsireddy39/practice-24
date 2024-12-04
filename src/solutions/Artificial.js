import React, { useEffect } from 'react';

import Layout from '../Layout';


export default function Artificial() {
    useEffect(() => {
        // Scroll to the top of the page when the Contact component mounts
        window.scrollTo(0, 0);
    }, []); // Runs only on component mount
  return(
  <Layout>
   <div className='content1'>

   <section class="hero-service-wrap hero-section-wrap hero-overview-wrap">
    <div class="hero-section-content-wrap">
        <div class="custom-container">
            <div class="hero-portfolio-body">
                <div class="hero-section-content text-center">
                    <h5 class="section-subtitle">Transforming Semiconductor Design with AI and GenAI</h5>
                    <h1 class="section-title fade-in">Artificial Intelligence & Advanced Analytics</h1>
                    <p>Our expertise in artificial intelligence, including generative AI (GenAI), computer vision, and natural language processing (NLP), is transforming the semiconductor landscape. We deploy advanced analytics to drive innovation, streamline design processes, and enable next-generation advancements. Whether it’s optimizing chip architecture or improving predictive maintenance, 
                        our AI-powered solutions ensure precision and scalability in every project.</p>
                </div>
            </div>
        </div>
    </div>
</section>
<section class="feature3-area feature3-style-2">
    
    <div class="custom-container">
        <div class="feature3-body">
            <div class="section-header">
                <h5 class="section-subtitle">core services</h5>
                <h1 class="section-title">Design Engineering Solutions
                    </h1>
            </div>

            <div class="feature3-lists">
                <div class="feature-box">
                    <i class="icon-box las la-check"></i>
                    <h3>VLSI Engineering & Silicon Design</h3>
                    <p>From Concept to Silicon with Seamless Integration
                    We specialize in designing chips from initial specifications to final silicon production, leveraging advanced CAD tools and deep expertise for 
                    seamless integration and collaboration across the entire VLSI lifecycle.</p>
                </div>
                <div class="feature-box">
                    <i class="icon-box las la-check"></i>
                    <h3>System Design Engineering</h3>
                    <p>Innovating End-to-End Electronic Systems with Precision and Certification
                    We provide complete electronic system design services, from visionary architectural planning to rigorous certification processes, ensuring innovation and precision 
                    for success in any system design project.</p>
                </div>
              
               
           
             
              
             
               
            </div>
            
        </div>
    </div>
</section>














</div>
    
 
 </Layout>
  )
}

