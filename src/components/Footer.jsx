import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
        <div className="container">
            <div className="footer-content-links d-flex justify-content-between">
                <div className="logo-content" style={{width: 365}}>
                    <img src="/images/Casa logo.png" alt="Facto Financial Services" />
                    <p>CASA provides fast, reliable, and transparent factoring services, helping business owners turn credit card transactions into instant   cash flow.</p>
                    <div className="social-links">
                        <h4>Follow us on</h4>
                        <div className="socialicons d-flex">
                            <a href=""><img src="/images/facebook.png" alt="Facebook" /></a>
                            <a href=""><img src="/images/twitter.png" alt="Twitter" /></a>
                            <a href=""><img src="/images/linkedin.png" alt="Linkedin" /></a>
                            <a href=""><img src="/images/instagram.png" alt="Instagram" /></a>
                        </div>
                    </div>
                </div>
                <div className="links-content">
                    <h4>Quick Links</h4>
                    <ul className='list-unstyled m-0'>
                        <li><a href=""><p>Home</p></a></li>
                        <li><a href=""><p>About Service</p></a></li>
                        <li><a href=""><p>Procedure of Service</p></a></li>
                        <li><a href=""><p>Pricing</p></a></li>
                        <li><a href=""><p>Why Casa is Different</p></a></li>
                        <li><a href=""><p>Contact</p></a></li>
                    </ul>
                </div>
                <div className="links-content">
                    <h4>Support</h4>
                    <ul className='list-unstyled m-0'>
                        <li><a href=""><p>Privacy policy</p></a></li>
                        <li><a href=""><p>Documentation</p></a></li>
                        <li><a href=""><p>Community</p></a></li>
                        <li><a href=""><p>Support center</p></a></li>
                        <li><a href=""><p>Contact</p></a></li>
                    </ul>
                </div>
                <div className="links-content">
                    <h4>Get in touch</h4>
                    <div className="location">
                        <div className="d-flex align-items-center">
                            <img src="/images/location.png" alt="Location" />
                            <h5>Address</h5>
                        </div>
                        <div className="addresstitle">
                            <p>123 Business Street, Suite<br/>500, New York, NY 10001</p>
                        </div>
                    </div>
                    <div className="location">
                        <div className="d-flex align-items-center">
                            <img src="/images/phone.png" alt="Phone Number" />
                            <h5>Phone</h5>
                        </div>
                        <div className="addresstitle">
                            <p>1 (800) 123-4567</p>
                        </div>
                    </div>
                    <div className="location">
                        <div className="d-flex align-items-center">
                            <img src="/images/mail.png" alt="Email" />
                            <h5>Email</h5>
                        </div>
                        <div className="addresstitle">
                            <p>upport@casa.finance</p>
                        </div>
                    </div>
                </div>
            </div>
            <hr />
            <div className="footer-below d-flex justify-content-between">
                <div className="copyright">
                    <p>Copyright © 2025 all rights Reserved.</p>
                </div>
                <div className='d-flex justify-content-between'>
                    <a href=""><p>Privacy</p></a>
                    <a href=""><p>Security</p></a>
                    <a href=""><p>Terms</p></a>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer
