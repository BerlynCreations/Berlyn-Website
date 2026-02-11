import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ArrowRight, 
  Star, 
  Send,
  Share2,
  TrendingUp,
  FileText,
  Target,
  Palette,
  BarChart3,
  Video,
  Code,
  LineChart,
  Users,
  MessageCircle,
  Compass,
  Mail,
  Phone,
  MapPin,
  Instagram
} from 'lucide-react';
import { services } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const iconMap = {
  Share2: Share2,
  TrendingUp: TrendingUp,
  FileText: FileText,
  Target: Target,
  Palette: Palette,
  BarChart3: BarChart3,
  Video: Video,
  Code: Code,
  LineChart: LineChart,
  Users: Users,
  MessageCircle: MessageCircle,
  Compass: Compass
};

const Home = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = entry.target.getAttribute('data-card-index');
            if (cardIndex && !visibleCards.includes(parseInt(cardIndex))) {
              setVisibleCards(prev => [...prev, parseInt(cardIndex)]);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const cards = document.querySelectorAll('.why-choose-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [visibleCards]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      if (response.data) {
        toast({
          title: "Message Sent Successfully!",
          description: "Thank you for reaching out. We'll get back to you within 24 hours.",
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Submission Failed",
        description: "There was an error sending your message. Please try again or contact us directly at info@berlyn.in",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="container header-content">
          <div className="logo-container">
            <img 
              src="https://customer-assets.emergentagent.com/job_5b08d63f-a283-41c2-8d13-379e50877338/artifacts/0ktsb8im_Yellow%20Clean%20Modern%20Monogram%20Initial%20A%20Letter%20Logo%20%281%29.png" 
              alt="Berlyn Creations Logo" 
              className="logo"
            />
            <span className="logo-text">Berlyn Creations</span>
          </div>
          <nav className="nav">
            <a href="#home" className="nav-link">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-title-main">Berlyn Creations</span>
              <span className="hero-tagline">Turning Vision into Visuals</span>
            </h1>
            <p className="hero-description">
              We transform brands through innovative digital marketing strategies, 
              stunning design, and data-driven results. Your success is our masterpiece.
            </p>
            <div className="hero-buttons">
              <Button className="btn-primary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                Get Started <ArrowRight className="btn-icon" size={20} />
              </Button>
              <Button className="btn-secondary" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
                Our Services
              </Button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-glow"></div>
              <img 
                src="https://customer-assets.emergentagent.com/job_5b08d63f-a283-41c2-8d13-379e50877338/artifacts/0ktsb8im_Yellow%20Clean%20Modern%20Monogram%20Initial%20A%20Letter%20Logo%20%281%29.png" 
                alt="Berlyn Creations" 
                className="hero-logo-large"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Berlyn Creations</h2>
            <p className="section-description">
              We don't just create content—we craft experiences that leave lasting impressions
            </p>
          </div>
          <div className="why-choose-grid">
            <div 
              className={`why-choose-card card-1 ${visibleCards.includes(0) ? 'visible' : ''}`}
              data-card-index="0"
            >
              <div className="card-icon-wrapper">
                <div className="card-icon-glow"></div>
                <Target className="card-icon" size={32} />
              </div>
              <h3 className="card-title">Strategy First</h3>
              <p className="card-description">
                Every pixel, every word, every campaign starts with a rock-solid strategy tailored to your goals.
              </p>
            </div>

            <div 
              className={`why-choose-card card-2 ${visibleCards.includes(1) ? 'visible' : ''}`}
              data-card-index="1"
            >
              <div className="card-icon-wrapper">
                <div className="card-icon-glow"></div>
                <Palette className="card-icon" size={32} />
              </div>
              <h3 className="card-title">Creative Excellence</h3>
              <p className="card-description">
                Award-winning designs that don't just look good—they convert and create emotional connections.
              </p>
            </div>

            <div 
              className={`why-choose-card card-3 ${visibleCards.includes(2) ? 'visible' : ''}`}
              data-card-index="2"
            >
              <div className="card-icon-wrapper">
                <div className="card-icon-glow"></div>
                <BarChart3 className="card-icon" size={32} />
              </div>
              <h3 className="card-title">Data-Driven Results</h3>
              <p className="card-description">
                We obsess over metrics and KPIs to ensure every rupee you invest delivers measurable ROI.
              </p>
            </div>

            <div 
              className={`why-choose-card card-4 ${visibleCards.includes(3) ? 'visible' : ''}`}
              data-card-index="3"
            >
              <div className="card-icon-wrapper">
                <div className="card-icon-glow"></div>
                <Users className="card-icon" size={32} />
              </div>
              <h3 className="card-title">Partnership Approach</h3>
              <p className="card-description">
                We're not just vendors—we're your growth partners invested in your long-term success.
              </p>
            </div>
          </div>

          <div className="creative-statement">
            <div className="statement-content">
              <div className="statement-line"></div>
              <p className="statement-text">
                "We believe great brands aren't built overnight. They're crafted through strategic thinking, 
                creative brilliance, and relentless execution. Let's build yours together."
              </p>
              <div className="statement-author">— Team Berlyn Creations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-description">
              Comprehensive digital marketing solutions tailored to elevate your brand
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <div key={service.id} className="service-card">
                  <div className="service-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About Berlyn Creations</h2>
              <p className="about-paragraph">
                At Berlyn Creations, we believe every brand has a unique story waiting to be told. 
                Our mission is simple yet powerful: <strong>Turning Vision into Visuals</strong>.
              </p>
              <p className="about-paragraph">
                We're a full-service digital marketing agency that combines creativity with 
                data-driven strategies to deliver exceptional results. From social media campaigns 
                to comprehensive brand positioning, we craft solutions that don't just look good—they 
                perform.
              </p>
              <p className="about-paragraph">
                Our team of passionate marketers, designers, and strategists work tirelessly to 
                ensure your brand stands out in today's competitive digital landscape. We're not 
                just service providers; we're your growth partners.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <Star className="feature-icon" size={24} />
                  <span>Award-Winning Team</span>
                </div>
                <div className="about-feature">
                  <Star className="feature-icon" size={24} />
                  <span>Data-Driven Results</span>
                </div>
                <div className="about-feature">
                  <Star className="feature-icon" size={24} />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="about-image-card">
                <div className="about-image-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-description">
              Ready to transform your brand? Let's start the conversation.
            </p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <h3 className="contact-info-title">Contact Information</h3>
              <p className="contact-info-text">
                Have a project in mind? We'd love to hear about it. Drop us a message and 
                we'll get back to you within 24 hours.
              </p>
              <div className="contact-details">
                <div className="contact-detail">
                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>
                  <span>info@berlyn.in</span>
                </div>
                <div className="contact-detail">
                  <div className="contact-icon">
                    <Phone size={20} />
                  </div>
                  <span>+91 80756 24854</span>
                </div>
                <div className="contact-detail">
                  <div className="contact-icon">
                    <MapPin size={20} />
                  </div>
                  <span>Cochin, Kerala</span>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <Input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="input-field"
                />
              </div>
              <div className="form-group">
                <Input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="input-field"
                />
              </div>
              <div className="form-group">
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>
              <div className="form-group">
                <Textarea
                  name="message"
                  placeholder="Tell us about your project"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="textarea-field"
                  rows={5}
                />
              </div>
              <Button type="submit" className="btn-primary btn-submit">
                Send Message <Send className="btn-icon" size={20} />
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo-container">
                <img 
                  src="https://customer-assets.emergentagent.com/job_5b08d63f-a283-41c2-8d13-379e50877338/artifacts/0ktsb8im_Yellow%20Clean%20Modern%20Monogram%20Initial%20A%20Letter%20Logo%20%281%29.png" 
                  alt="Berlyn Creations" 
                  className="footer-logo"
                />
                <span className="footer-logo-text">Berlyn Creations</span>
              </div>
              <p className="footer-tagline">Turning Vision into Visuals</p>
              <div className="footer-social">
                <a href="https://www.instagram.com/berlyn.creations" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4 className="footer-heading">Services</h4>
                <a href="#services" className="footer-link">Social Media Marketing</a>
                <a href="#services" className="footer-link">SEO Optimization</a>
                <a href="#services" className="footer-link">Content Creation</a>
                <a href="#services" className="footer-link">Brand Strategy</a>
              </div>
              <div className="footer-column">
                <h4 className="footer-heading">Company</h4>
                <a href="#about" className="footer-link">About Us</a>
                <a href="#services" className="footer-link">Our Services</a>
                <a href="#contact" className="footer-link">Contact</a>
                <a href="#" className="footer-link">Careers</a>
              </div>
              <div className="footer-column">
                <h4 className="footer-heading">Legal</h4>
                <a href="#" className="footer-link">Privacy Policy</a>
                <a href="#" className="footer-link">Terms of Service</a>
                <a href="#" className="footer-link">Cookie Policy</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copyright">
              © 2025 Berlyn Creations. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
