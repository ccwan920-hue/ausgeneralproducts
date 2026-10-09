import { FormEvent, useEffect, useState } from "react";
import { PrivacyContent, TermsContent } from "./legal";

type LegalView = "terms" | "privacy" | null;

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" /></svg>
);

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ageGateOpen, setAgeGateOpen] = useState(false);
  const [productUnlocked, setProductUnlocked] = useState(false);
  const [legalView, setLegalView] = useState<LegalView>(null);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.body.style.overflow = ageGateOpen || legalView ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [ageGateOpen, legalView]);

  const closeMenu = () => setMenuOpen(false);
  const showProduct = () => {
    setProductUnlocked(true);
    setAgeGateOpen(false);
    requestAnimationFrame(() => document.querySelector("#regulated-product")?.scrollIntoView({ behavior: "smooth" }));
  };
  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Australia General Products home" onClick={closeMenu}>
          <img src="/images/agp-logo-silver.png" alt="Australia General Products" />
        </a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#brand" onClick={closeMenu}>Our Story</a>
          <button type="button" onClick={() => { closeMenu(); setAgeGateOpen(true); }}>Our Product</button>
          <a href="#contact" onClick={closeMenu}>Contact Us</a>
        </nav>
        <span className="language">EN</span>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-kicker">Est. in Australia · Global outlook</p>
            <h1>Australia<br />General Products</h1>
            <p className="hero-line">Straight from Australian</p>
            <a className="button button-light" href="#brand">Discover more <Arrow /></a>
          </div>
          <div className="hero-index"><span>01</span><i /><span>05</span></div>
        </section>

        <section className="about section" id="about">
          <div className="section-number">01</div>
          <div className="about-copy">
            <p className="eyebrow">Who we are</p>
            <h2>Australian owned.<br /><em>Purposefully global.</em></h2>
            <p className="lead">Australia General Products Pty Ltd is a young and thriving Australian-owned company dedicated to providing high-quality, accessible products for daily life.</p>
            <p>We specialise in dairy products, tobacco goods and fast-moving consumer goods, serving the domestic Australian market and international exports with a strong focus on North America, East Asia and Southeast Asia.</p>
            <div className="company-stamp"><span>AGP</span><small>Excellence rooted<br />in authenticity</small></div>
          </div>
          <figure className="about-image">
            <img src="/images/about-landscape.jpg" alt="Australian landscape" />
            <figcaption>Australian origins · International reach</figcaption>
          </figure>
        </section>

        <section className="brand-story" id="brand">
          <div className="brand-visual"><img src="/images/dairy-pasture.jpg" alt="Cattle on an Australian pasture" /></div>
          <div className="brand-copy">
            <p className="eyebrow light">GikBan brand story</p>
            <img className="gikban-logo" src="/images/gikban-dairy.png" alt="GikBan" />
            <h2>Australia’s pinnacle<br />of pure nutrition.</h2>
            <p>From Australia’s vast, unspoiled pastures, AGP presents GikBan—a name that embodies our relentless pursuit of perfection.</p>
            <div className="name-grid">
              <div><strong>Gik</strong><span>Derived from “极致” — ultimate.</span></div>
              <div><strong>Ban</strong><span>Short for benchmark — industry-leading.</span></div>
            </div>
          </div>
        </section>

        <section className="principles section">
          <div className="section-heading">
            <p className="eyebrow">Pure Australian origins</p>
            <h2>Where nature<br />meets innovation.</h2>
          </div>
          <div className="principle-list">
            <article><span>01</span><h3>Grass-Fed Milk</h3><p>Sourced exclusively from free-range, grass-fed Australian cows.</p></article>
            <article><span>02</span><h3>Clean Formula</h3><p>No added sucrose or artificial additives.</p></article>
            <article><span>03</span><h3>Local Production</h3><p>Entirely made in Australia, from pasture to packaging.</p></article>
            <article><span>04</span><h3>Gentle Processing</h3><p>Low-temperature techniques preserve natural nutrients.</p></article>
          </div>
          <blockquote>“Purity isn’t a claim — it’s proven in every step. Excellence isn’t a goal — it’s our starting point.”</blockquote>
        </section>

        <section className="restricted-callout" id="product">
          <div>
            <p className="eyebrow light">Regulated product information</p>
            <h2>Access restricted</h2>
            <p>Product information is limited to adult smokers residing in Australia. No tobacco sales are conducted through this website.</p>
          </div>
          <button className="button button-outline" type="button" onClick={() => setAgeGateOpen(true)}>Enter 18+ area <Arrow /></button>
        </section>

        {productUnlocked && (
          <section className="regulated-product section" id="regulated-product">
            <div className="warning-copy">
              <p className="warning-label">Health warning</p>
              <h2>Smoking is harmful<br />to your health.</h2>
              <p className="lead">Quitting smoking early is good for your health.</p>
              <p>AGP is the owner of the GikBan brand and operates in compliance with Australian tobacco control laws, including the Tobacco Advertising Prohibition Act 1992, Tobacco Plain Packaging Act 2011 and state-based regulations.</p>
              <ul><li>We do not advertise or promote tobacco products to the public.</li><li>Product information is provided solely for regulatory compliance.</li><li>No tobacco sales are conducted through this website.</li></ul>
              <p className="quitline">For quitting assistance, contact Quitline <a href="tel:137848">13 7848</a>.</p>
            </div>
            <div className="product-gallery">
              <img src="/images/gikban-trademark.jpg" alt="GikBan registered trademark information" />
              <img src="/images/gikban-cigarettes.jpg" alt="GikBan tobacco packaging information" />
            </div>
          </section>
        )}

        <section className="contact" id="contact">
          <div className="contact-banner"><p className="eyebrow light">General and product enquiries</p><h2>Let’s build the next<br />market together.</h2></div>
          <div className="contact-grid section">
            <div className="contact-intro">
              <p>For product enquiries, regional distribution and wholesale partnerships, complete the form or contact our Australian customer service team.</p>
              <a className="phone-link" href="tel:1800011981"><small>Australia Customer Service</small>1 800 011 981</a>
              <div className="declaration"><strong>Official brand ownership</strong><span>Australia General Products Pty Ltd</span><span>ACN 678 917 103 · ABN 91 678 917 103</span><span>GIKBAN® · Australian Trademark No. 2483508</span></div>
            </div>
            <form className="contact-form" onSubmit={submitForm}>
              <div className="form-row"><label>First Name<input required name="firstName" autoComplete="given-name" /></label><label>Last Name<input required name="lastName" autoComplete="family-name" /></label></div>
              <label>Email<input required type="email" name="email" autoComplete="email" /></label>
              <div className="form-row"><label>Company<input name="company" /></label><label>Position<input name="position" /></label></div>
              <label>Phone<input type="tel" name="phone" autoComplete="tel" /></label>
              <label>Message<textarea required name="message" rows={4} /></label>
              <label className="consent"><input required type="checkbox" /> <span>I agree that AGP may use these details to respond to my enquiry.</span></label>
              <button className="button button-dark" type="submit">Submit enquiry <Arrow /></button>
              {formSent && <p className="form-status" role="status">Thank you. This static copy does not transmit form data; please call 1 800 011 981 to complete your enquiry.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-art" />
        <div className="footer-grid">
          <img src="/images/agp-logo-silver.png" alt="Australia General Products" />
          <div><strong>Australia General Products Pty Ltd</strong><p>Straight from Australian.</p></div>
          <div className="footer-links"><button type="button" onClick={() => setLegalView("terms")}>Terms of use</button><button type="button" onClick={() => setLegalView("privacy")}>Privacy Policy</button></div>
        </div>
        <p className="copyright">Copyright © 2025 Australia General Products Pty Ltd.</p>
      </footer>

      {ageGateOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setAgeGateOpen(false)}>
          <section className="age-modal" role="dialog" aria-modal="true" aria-labelledby="age-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" aria-label="Close" onClick={() => setAgeGateOpen(false)}>×</button>
            <span className="age-mark">18+</span>
            <p className="eyebrow">Access restricted</p>
            <h2 id="age-title">Are you 18 years<br />or older?</h2>
            <p>Enter only if you are at least 18 years of age and an adult smoker residing in Australia.</p>
            <div className="age-actions"><button type="button" onClick={showProduct}>Yes, I am over 18</button><button type="button" onClick={() => setAgeGateOpen(false)}>No, I am under 18</button></div>
          </section>
        </div>
      )}

      {legalView && (
        <div className="modal-backdrop legal-backdrop" role="presentation" onMouseDown={() => setLegalView(null)}>
          <section className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="legal-header"><div><p className="eyebrow">Legal</p><h2 id="legal-title">{legalView === "terms" ? "Terms of use" : "Privacy Policy"}</h2></div><button className="modal-close" type="button" aria-label="Close" onClick={() => setLegalView(null)}>×</button></div>
            {legalView === "terms" ? <TermsContent /> : <PrivacyContent />}
          </section>
        </div>
      )}
    </div>
  );
}
