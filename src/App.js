import React, { useState, useEffect } from 'react';
import './index.css';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // ✅ closes menu after click
    setActiveTab(sectionId); // ✅ highlights active tab
  };

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <div className="nav-logo">
            <h2 className="logo-text">SkyAstrall</h2>
          </div>

          {/* Menu Links */}
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <a
              href="#home"
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => scrollToSection('home')}
            >
              Home
            </a>
            <a
              href="#services"
              className={`nav-link ${activeTab === 'services' ? 'active' : ''}`}
              onClick={() => scrollToSection('services')}
            >
              Services
            </a>
            <a
              href="#about"
              className={`nav-link ${activeTab === 'about' ? 'active' : ''}`}
              onClick={() => scrollToSection('about')}
            >
              About
            </a>
            <a
              href="#testimonials"
              className={`nav-link ${activeTab === 'testimonials' ? 'active' : ''}`}
              onClick={() => scrollToSection('testimonials')}
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </a>
            <button className="btn-glow nav-cta" onClick={toggleModal}>
              Get in Touch →
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div
            className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>
    

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-line hero-blink">INNOVATION</span>
            <span className="hero-line hero-blink-delay">THROUGH</span>
            <span className="hero-line gradient-text hero-blink-strong">TECHNOLOGY</span>
          </h1>
          <p className="hero-description">
            SkyAstrall delivers next-generation software solutions, AI integration, and blockchain implementation with unmatched technical excellence.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Explore Services</button>
            <button className="btn btn-secondary">Contact Us</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3 color="color:white;">150+</h3>
              <p>Projects</p>
            </div>
            <div className="stat">
              <h3 color="color:white;">50+</h3>
              <p>Clients</p>
            </div>
            <div className="stat">
  <div className="star-rating" aria-label="5-Star Rating">
    <span className="gold-star">5</span>
    <span className="gold-star">★</span>
    <span className="gold-star">★</span>
    <span className="gold-star">★</span>
    <span className="gold-star">★</span>
    <span className="gold-star">★</span>
  </div>
  <p className="gold-star star-rating-text ">Rating</p>
</div>

          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-tags">
            <div className="tag">Rapid Development</div>
            <div className="tag">AI Integration</div>
            <div className="tag">Secure Solutions</div>
            <div className="tag">Custom Development</div>
          </div>
          {/* Orbit Scene with Tech Orbits */}
          <div className="orbit-scene" aria-hidden="true">
            <div className="orbit orbit-outer">
              <div className="orb orb-react">⚛️</div>
              <div className="orb orb-python">🐍</div>
            </div>
            <div className="orbit orbit-middle">
              <div className="orb orb-django">🎯</div>
              <div className="orb orb-aws">☁️</div>
            </div>
            <div className="orbit orbit-inner">
              <div className="orb orb-rust">🦀</div>
              <div className="orb orb-js">⚡</div>
            </div>
            <div className="orbit-core gradient-text">SkyAstrall</div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>SCROLL DOWN FOR MORE</span>
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Scrolling Tech Stack Section */}
      <section className="scrolling-tech-section">
        <div className="container">
          <h2 className="section-title">Our Technology Expertise</h2>
          <div className="tech-scroll-container">
            <div className="tech-scroll">
              <div className="tech-logo">
                <span className="tech-icon">🐍</span>
                <span>Python</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">🎯</span>
                <span>Django</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">⚡</span>
                <span>JavaScript</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">⚛️</span>
                <span>React</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">📱</span>
                <span>React Native</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">🦀</span>
                <span>Rust</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">🔧</span>
                <span>Arduino</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">⚙️</span>
                <span>STM32</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">🐍</span>
                <span>MicroPython</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">👁️</span>
                <span>Computer Vision</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">🧠</span>
                <span>TensorFlow</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">☁️</span>
                <span>AWS/Azure</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">🔗</span>
                <span>Blockchain</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">🎨</span>
                <span>UI/UX Design</span>
              </div>
              <div className="tech-logo">
                <span className="tech-icon">📊</span>
                <span>Data Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">WHAT WE DO</span>
            <h2 className="section-title">Our Services</h2>
            <p className="section-description">
              We offer a comprehensive range of tech solutions to empower your business in the digital era.
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card shine-effect">
              <div className="service-icon">💻</div>
              <h3>Custom Software</h3>
              <p>Tailor-made software solutions designed to meet your specific business requirements and optimize your operations.</p>
              <ul className="service-features">
                <li>Web Applications</li>
                <li>Mobile Applications</li>
                <li>Desktop Software</li>
              </ul>
              <button className="btn btn-outline">Learn More</button>
            </div>
            <div className="service-card shine-effect">
              <div className="service-icon">🧠</div>
              <h3>AI/ML Solutions</h3>
              <p>Leverage the power of artificial intelligence and machine learning to gain insights and automate processes.</p>
              <ul className="service-features">
                <li>Predictive Analytics</li>
                <li>Computer Vision</li>
                <li>Natural Language Processing</li>
              </ul>
              <button className="btn btn-outline">Learn More</button>
            </div>
            <div className="service-card shine-effect">
              <div className="service-icon">🔧</div>
              <h3>Hardware Projects</h3>
              <p>Innovative hardware solutions using Arduino, STM32, MicroPython, and other cutting-edge technologies.</p>
              <ul className="service-features">
                <li>IoT Solutions</li>
                <li>Embedded Systems (Arduino/STM32)</li>
                <li>Electronic Prototypes</li>
              </ul>
              <button className="btn btn-outline">Learn More</button>
            </div>
            <div className="service-card shine-effect">
              <div className="service-icon">₿</div>
              <h3>Crypto Solutions</h3>
              <p>Blockchain-based solutions to enhance security, transparency, and efficiency in your business.</p>
              <ul className="service-features">
                <li>Smart Contracts</li>
                <li>DApps Development</li>
                <li>Blockchain Integration</li>
              </ul>
              <button className="btn btn-outline">Learn More</button>
            </div>
            <div className="service-card shine-effect">
              <div className="service-icon">🌐</div>
              <h3>Web Development</h3>
              <p>Modern, responsive web applications with exceptional performance and user experience.</p>
              <ul className="service-features">
                <li>Django/Flask Applications</li>
                <li>React/React Native</li>
                <li>E-commerce Solutions</li>
              </ul>
              <button className="btn btn-outline">Learn More</button>
            </div>
            <div className="service-card shine-effect">
              <div className="service-icon">🎨</div>
              <h3>UI/UX Design</h3>
              <p>Stunning, intuitive interfaces that delight users and drive engagement with your product.</p>
              <ul className="service-features">
                <li>User Interface Design</li>
                <li>User Experience Design</li>
                <li>Prototyping & Wireframing</li>
              </ul>
              <button className="btn btn-outline">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">WHO WE ARE</span>
            <h2 className="section-title">About SkyAstrall</h2>
            <p className="section-description">
              We're a team of passionate technology enthusiasts dedicated to creating innovative solutions that transform businesses.
            </p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <div className="about-section">
                <h3>Our Mission</h3>
                <p>At SkyAstrall, we strive to bridge the gap between cutting-edge technology and practical business solutions. Our mission is to empower businesses through innovative software, AI/ML implementations, and hardware solutions that drive growth and efficiency.</p>
              </div>
              <div className="about-section">
                <h3>Our Approach</h3>
                <p>We believe in a collaborative approach, working closely with our clients to understand their unique challenges and goals. By combining technical expertise with creative problem-solving, we deliver solutions that exceed expectations.</p>
              </div>
              <div className="about-section">
                <h3>Why Choose Us</h3>
                <div className="why-choose-us">
                  <div className="feature">
                    <h4>5-Star Rated Services</h4>
                    <p>Consistent client satisfaction with exceptional delivery.</p>
                  </div>
                  <div className="feature">
                    <h4>Specialized Expertise</h4>
                    <p>Deep knowledge across multiple technology domains.</p>
                  </div>
                  <div className="feature">
                    <h4>Rapid Delivery</h4>
                    <p>Quick turnaround without compromising on quality.</p>
                  </div>
                  <div className="feature">
                    <h4>Dedicated Support</h4>
                    <p>Comprehensive maintenance and support for all projects.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-visual">
              <div className="tech-stack-enhanced">
                <h3>Our Tech Stack</h3>
                <div className="tech-items-enhanced">
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">🐍</span>
                    <span>Python</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">🎯</span>
                    <span>Django</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">⚡</span>
                    <span>JavaScript</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">⚛️</span>
                    <span>React</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">📱</span>
                    <span>React Native</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">🦀</span>
                    <span>Rust</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">🔧</span>
                    <span>Arduino</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">⚙️</span>
                    <span>STM32</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">🐍</span>
                    <span>MicroPython</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">👁️</span>
                    <span>Computer Vision</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">🧠</span>
                    <span>TensorFlow</span>
                  </div>
                  <div className="tech-item-enhanced">
                    <span className="tech-icon">☁️</span>
                    <span>AWS/Azure</span>
                  </div>
                </div>
              </div>
              <div className="performance-metrics-enhanced">
                <h3>Key Performance Metrics</h3>
                <div className="metrics-enhanced">
                  <div className="metric-enhanced">
                    <div className="metric-icon">📊</div>
                    <h4>Projects Completed</h4>
                    <span>100+</span>
                    <div className="progress-bar-small">
                      <div className="progress-fill-small" style={{width: '100%'}}></div>
                    </div>
                  </div>
                  <div className="metric-enhanced">
                    <div className="metric-icon">😊</div>
                    <h4>Client Satisfaction</h4>
                    <span>98%</span>
                    <div className="progress-bar-small">
                      <div className="progress-fill-small" style={{width: '98%'}}></div>
                    </div>
                  </div>
                  <div className="metric-enhanced">
                    <div className="metric-icon">⏰</div>
                    <h4>On-time Delivery</h4>
                    <span>95%</span>
                    <div className="progress-bar-small">
                      <div className="progress-fill-small" style={{width: '95%'}}></div>
                    </div>
                  </div>
                  <div className="metric-enhanced">
                    <div className="metric-icon">🔄</div>
                    <h4>Return Clients</h4>
                    <span>82%</span>
                    <div className="progress-bar-small">
                      <div className="progress-fill-small" style={{width: '82%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">CLIENT FEEDBACK</span>
            <h2 className="section-title">Client Testimonials</h2>
            <p className="section-description">
              Don't just take our word for it. Here's what our clients have to say about working with us.
            </p>
          </div>
          <div className="testimonials-carousel">
            <div className="testimonial-track">
              <div className="testimonial-card">
                <p>"Was a joy to work with, responded fast and started work almost immediately, delivering satisfactory results in a very short amount of time for fair pricing."</p>
                <div className="testimonial-author">
                  <div className="author-avatar">H</div>
                  <div className="author-info">
                    <h4>haram_man</h4>
                    <span>Denmark • Desktop Applications</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <p>"Lovely dealing with Gagan. He goes above and beyond what you ask for and is very easy to communicate with. Thanks again!"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">J</div>
                  <div className="author-info">
                    <h4>jubilee25</h4>
                    <span>United Kingdom • Desktop Applications</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <p>"An outstanding experience, Gagan Raj was amazing, very professional and understood all my needs. Also very reactive and fast. Thanks again for your work."</p>
                <div className="testimonial-author">
                  <div className="author-avatar">C</div>
                  <div className="author-info">
                    <h4>cobra2</h4>
                    <span>France • Desktop Applications</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <p>"Exceptional work quality and communication. The project was delivered on time with great attention to detail. Highly recommended!"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">A</div>
                  <div className="author-info">
                    <h4>alex_developer</h4>
                    <span>USA • Web Development</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <p>"Professional, reliable, and creative solutions. The team exceeded our expectations and delivered outstanding results."</p>
                <div className="testimonial-author">
                  <div className="author-avatar">M</div>
                  <div className="author-info">
                    <h4>maria_tech</h4>
                    <span>Canada • Mobile Apps</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fiverr-profile">
            <div className="fiverr-badge">
              <h3>Level 2 Seller on Fiverr</h3>
              <div className="rating">5.0 (50+ reviews)</div>
              <p>Committed to prompt delivery and tailored solutions. Let's discuss your project and bring your ideas to life!</p>
              <button className="btn btn-primary">View Fiverr Profile</button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">REACH OUT</span>
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-description">
              Ready to start your next project or have questions? Reach out to us and let's create something amazing together.
            </p>
          </div>
          <div className="contact-content">
            <div className="contact-form-section">
              <h3>Send us a Message</h3>
              <form className="contact-form">
                <input type="text" placeholder="Full Name" />
                <input type="email" placeholder="Email Address" />
                <input type="text" placeholder="Subject" />
                <textarea placeholder="Message"></textarea>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
            <div className="contact-info-section">
              <h3>Contact Information</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <h4>Location</h4>
                  <p>India</p>
                </div>
                <div className="contact-item">
                  <h4>Email</h4>
                  <p>info@skyastrall.com</p>
                </div>
                <div className="contact-item">
                  <h4>Phone</h4>
                  <p>+91-1234567890</p>
                </div>
              </div>
              <div className="connect-section">
                <h4>Connect with Us</h4>
                <div className="social-links">
                  <a href="#" className="social-link">LinkedIn</a>
                  <a href="#" className="social-link">GitHub</a>
                  <a href="#" className="social-link">Twitter</a>
                </div>
              </div>
              <div className="faq-section">
                <h4>Frequently Asked Questions</h4>
                <div className="faq-item">
                  <h5>What types of projects do you work on?</h5>
                  <p>We specialize in custom software development, AI/ML solutions, hardware projects using Arduino & STM32, MicroPython, and crypto solutions. We work with businesses of all sizes across various industries.</p>
                </div>
                <div className="faq-item">
                  <h5>How long does a typical project take?</h5>
                  <p>Project timelines vary depending on complexity and scope. Small projects may take a few weeks, while larger ones can span several months. We'll provide a detailed timeline during our initial consultation.</p>
                </div>
                <div className="faq-item">
                  <h5>Do you provide ongoing support?</h5>
                  <p>Yes! We offer ongoing support and maintenance for all our projects. We're committed to ensuring your solution continues to perform optimally long after launch.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>SkyAstrall</h3>
              <p>Cutting-edge solutions for modern challenges. We bring your ideas to life with advanced technology and exceptional expertise.</p>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Custom Software</a></li>
                <li><a href="#services">AI/ML Solutions</a></li>
                <li><a href="#services">Hardware Projects</a></li>
                <li><a href="#services">Crypto Solutions</a></li>
                <li><a href="#services">UI/UX Design</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <ul>
                <li>India</li>
                <li>info@skyastrall.com</li>
                <li>+91-1234567890</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 SkyAstrall. All rights reserved.</p>
            <button className="back-to-top" onClick={() => scrollToSection('home')}>Back to top</button>
          </div>
        </div>
      </footer>

      {/* 3D Contact Modal */}
      {isModalOpen && (
        <div className="modal-3d-overlay" onClick={toggleModal}>
          <div className="modal-3d-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-3d-header">
              <h3>Get in Touch</h3>
              <button className="modal-3d-close" onClick={toggleModal}>×</button>
            </div>
            <div className="modal-3d-body">
              <p>Ready to start your next project? Let's discuss how we can help!</p>
              <form className="modal-3d-form">
                <div className="form-group">
                  <input type="text" placeholder="Full Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Email Address" required />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Project Type" />
                </div>
                <div className="form-group">
                  <textarea placeholder="Project Description" rows="4"></textarea>
                </div>
                <button type="submit" className="btn btn-primary modal-submit">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;