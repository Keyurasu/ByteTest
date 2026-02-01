import React, { useEffect, useState } from 'react';
import './Landing.css';

const Landing: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        
        <div className="hero-content">
          <div className={`hero-text ${isVisible ? 'visible' : ''}`}>
            <h1 className="hero-title">
              <span className="title-line">Build Faster</span>
              <span className="title-line title-gradient">Ship Smarter</span>
            </h1>
            <p className="hero-subtitle">
              The next-generation development platform that transforms your ideas into reality with unprecedented speed and precision.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={scrollToFeatures}>
                Get Started
                <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <button className="btn btn-secondary">
                Watch Demo
                <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polygon points="10,8 16,12 10,16"/>
                </svg>
              </button>
            </div>
          </div>
          
          <div className={`hero-visual ${isVisible ? 'visible' : ''}`}>
            <div className="glass-card glass-card-large">
              <div className="code-preview">
                <div className="code-header">
                  <div className="code-dots">
                    <span className="dot dot-red"></span>
                    <span className="dot dot-yellow"></span>
                    <span className="dot dot-green"></span>
                  </div>
                  <span className="code-title">ByteTest.tsx</span>
                </div>
                <div className="code-content">
                  <pre><code>
<span className="code-keyword">import</span> <span className="code-module">Byte</span> <span className="code-keyword">from</span> <span className="code-string">'@bytetest/core'</span>;

<span className="code-keyword">const</span> <span className="code-function">app</span> = <span className="code-keyword">new</span> <span className="code-class">Byte</span>({
  <span className="code-property">performance</span>: <span className="code-string">'blazing'</span>,
  <span className="code-property">design</span>: <span className="code-string">'stunning'</span>,
  <span className="code-property">scale</span>: <span className="code-string">'infinite'</span>
});

<span className="code-comment">// Deploy in seconds</span>
<span className="code-keyword">await</span> app.<span className="code-function">deploy</span>();
                  </code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-accent">Powerful</span> Features
            </h2>
            <p className="section-subtitle">
              Everything you need to build, deploy, and scale your applications
            </p>
          </div>
          
          <div className="features-grid">
            {[
              {
                icon: '⚡',
                title: 'Lightning Fast',
                description: 'Optimized performance that loads in milliseconds, keeping your users engaged.'
              },
              {
                icon: '🎨',
                title: 'Beautiful Design',
                description: 'Pre-built components with stunning aesthetics that look great out of the box.'
              },
              {
                icon: '🔒',
                title: 'Secure by Default',
                description: 'Enterprise-grade security with built-in protection against common vulnerabilities.'
              },
              {
                icon: '📱',
                title: 'Fully Responsive',
                description: 'Perfect on every device, from mobile phones to large desktop displays.'
              },
              {
                icon: '🔄',
                title: 'Real-time Updates',
                description: 'Live synchronization across all your applications and team members.'
              },
              {
                icon: '🚀',
                title: 'Instant Deploy',
                description: 'One-click deployment to global edge networks for maximum speed.'
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="feature-card glass-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: '99.9%', label: 'Uptime' },
              { value: '50K+', label: 'Developers' },
              { value: '1M+', label: 'Deployments' },
              { value: '<100ms', label: 'Response Time' }
            ].map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content glass-card">
            <h2 className="cta-title">Ready to Transform Your Development?</h2>
            <p className="cta-subtitle">
              Join thousands of developers building the future with ByteTest
            </p>
            <button className="btn btn-primary btn-large">
              Start Building Free
              <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3 className="footer-logo">ByteTest</h3>
              <p className="footer-tagline">Build faster, ship smarter.</p>
            </div>
            <div className="footer-links">
              <div className="footer-link-group">
                <h4>Product</h4>
                <a href="#">Features</a>
                <a href="#">Pricing</a>
                <a href="#">Documentation</a>
              </div>
              <div className="footer-link-group">
                <h4>Company</h4>
                <a href="#">About</a>
                <a href="#">Blog</a>
                <a href="#">Careers</a>
              </div>
              <div className="footer-link-group">
                <h4>Support</h4>
                <a href="#">Help Center</a>
                <a href="#">Contact</a>
                <a href="#">Status</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 ByteTest. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
