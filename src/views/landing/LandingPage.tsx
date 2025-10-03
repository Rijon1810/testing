import React from "react";
import "./landing.css";

const LandingPage: React.FC = () => {
  return (
    <div className="page">
      <header className="header">
        <div className="container header-inner">
          <h1 className="brand">eSTOKKYAM Wallet</h1>
          <nav className="nav">
            <a href="#features" className="nav-link">
              Features
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h2 className="title">A simple wallet for your crypto.</h2>
            <p className="subtitle">
              Store, send, and receive with peace of mind. No noise—just the
              essentials.
            </p>

            <div className="product">
              <img
                src="/images/lock-logo.png"
                alt="eSTOKKYAM Wallet preview"
                className="product-img"
              />
            </div>

            <p className="intro">
              eSTOKKYAM Wallet keeps your assets safe and easy to manage. It
              works on desktop and mobile, and it takes only a minute to get
              started.
            </p>

            <a href="#contact" className="btn">
              Get Started
            </a>
          </div>
        </section>

        <section id="features" className="features">
          <div className="container">
            <h3 className="section-title">What you get</h3>
            <div className="grid">
              <article className="card">
                <h4 className="card-title">Secure by default</h4>
                <p className="card-text">
                  Local keys, encryption, and simple recovery options. No extra
                  steps.
                </p>
              </article>

              <article className="card">
                <h4 className="card-title">Fast transfers</h4>
                <p className="card-text">
                  Send and receive in seconds with clear, upfront fees.
                </p>
              </article>

              <article className="card">
                <h4 className="card-title">Straightforward UI</h4>
                <p className="card-text">
                  Clean layout, readable numbers, and helpful labels—nothing
                  more.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="container">
          <h5 className="footer-title">Contact</h5>
          <ul className="contact">
            <li> support@estokkyam.com</li>
            <li> +1 (555) 123-4567</li>
            <li> estokkyam.com</li>
            <li> 123 eSTOKKYAM Street</li>
          </ul>
          <small className="copy">
            © {new Date().getFullYear()} eSTOKKYAM Wallet
          </small>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
