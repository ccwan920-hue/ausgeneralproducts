import { FormEvent, useEffect, useState } from "react";
import { copy, type Language } from "./i18n";
import { PrivacyContent, TermsContent } from "./legal";

type LegalView = "terms" | "privacy" | null;
type PageView = "home" | "our-story" | "product" | "health-warning" | "contact";

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" /></svg>
);

const BackArrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H5M9 5l-5 5 5 5" /></svg>
);

export function App() {
  const [lang, setLang] = useState<Language>("en");
  const [page, setPage] = useState<PageView>("home");
  const [ageVerified, setAgeVerified] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ageGateOpen, setAgeGateOpen] = useState(false);
  const [legalView, setLegalView] = useState<LegalView>(null);
  const [formSent, setFormSent] = useState(false);

  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.title = t.docTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t.metaDescription);
    }
  }, [lang, t.docTitle, t.metaDescription]);

  useEffect(() => {
    document.body.style.overflow = ageGateOpen || legalView ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [ageGateOpen, legalView]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === "#our-story") {
        setPage("our-story");
        window.scrollTo({ top: 0, behavior: "auto" });
      } else if (hash === "#product") {
        setPage("product");
        window.scrollTo({ top: 0, behavior: "auto" });
      } else if (hash === "#contact") {
        setPage("contact");
        window.scrollTo({ top: 0, behavior: "auto" });
      } else if (hash === "#health-warning") {
        if (ageVerified) {
          setPage("health-warning");
          window.scrollTo({ top: 0, behavior: "auto" });
        } else {
          setPage("product");
          setAgeGateOpen(true);
        }
      } else {
        setPage("home");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [ageVerified]);

  const closeMenu = () => setMenuOpen(false);
  const switchLang = (nextLang: Language) => {
    setLang(nextLang);
    closeMenu();
  };
  const openOurStoryPage = () => {
    closeMenu();
    setPage("our-story");
    if (window.location.hash !== "#our-story") {
      window.history.pushState(null, "", "#our-story");
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const openProductPage = () => {
    closeMenu();
    setPage("product");
    if (window.location.hash !== "#product") {
      window.history.pushState(null, "", "#product");
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const openContactPage = () => {
    closeMenu();
    setPage("contact");
    if (window.location.hash !== "#contact") {
      window.history.pushState(null, "", "#contact");
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const openHealthWarningPage = () => {
    closeMenu();
    setAgeVerified(true);
    setAgeGateOpen(false);
    setPage("health-warning");
    if (window.location.hash !== "#health-warning") {
      window.history.pushState(null, "", "#health-warning");
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const goHome = (sectionId?: string) => {
    closeMenu();
    setPage("home");
    const targetHash = sectionId ? `#${sectionId}` : "";
    const targetUrl = targetHash || (window.location.pathname + window.location.search);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetUrl);
    }
    if (sectionId) {
      requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" }));
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };
  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
  };

  const renderLangSwitcher = (mobile = false) => (
    <div className={mobile ? "language language-mobile" : "language"} role="group" aria-label={t.nav.langSwitcherAria}>
      <button
        type="button"
        className={lang === "en" ? "lang-button lang-active" : "lang-button"}
        aria-pressed={lang === "en"}
        onClick={() => switchLang("en")}
      >
        EN
      </button>
      <span className="lang-sep" aria-hidden="true">/</span>
      <button
        type="button"
        className={lang === "zh" ? "lang-button lang-active" : "lang-button"}
        aria-pressed={lang === "zh"}
        onClick={() => switchLang("zh")}
      >
        ZH
      </button>
    </div>
  );

  const renderLightHeader = (activePage: "our-story" | "product" | "health-warning" | "contact") => (
    <header className="site-header site-header-light">
      <button className="brand brand-button" type="button" aria-label={t.nav.homeAria} onClick={() => goHome()}>
        <img src="./images/agp-logo.png" alt="Australia General Products" />
      </button>
      <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label={t.nav.toggleMenu} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
        <button type="button" onClick={() => goHome()}>{t.nav.home}</button>
        <button type="button" onClick={() => goHome("about")}>{t.nav.about}</button>
        <button
          className={activePage === "our-story" ? "nav-active" : undefined}
          type="button"
          aria-current={activePage === "our-story" ? "page" : undefined}
          onClick={activePage === "our-story" ? closeMenu : openOurStoryPage}
        >
          {t.nav.story}
        </button>
        <button
          className={activePage === "product" || activePage === "health-warning" ? "nav-active" : undefined}
          type="button"
          aria-current={activePage === "product" || activePage === "health-warning" ? "page" : undefined}
          onClick={activePage === "product" ? closeMenu : openProductPage}
        >
          {t.nav.product}
        </button>
        <button
          className={activePage === "contact" ? "nav-active" : undefined}
          type="button"
          aria-current={activePage === "contact" ? "page" : undefined}
          onClick={activePage === "contact" ? closeMenu : openContactPage}
        >
          {t.nav.contact}
        </button>
        {renderLangSwitcher(true)}
      </nav>
      {renderLangSwitcher()}
    </header>
  );

  const footer = (
    <footer className="footer">
      <img className="footer-art" src="./images/footer-australia.png" alt="" aria-hidden="true" />
      <div className="footer-grid">
        <img src="./images/agp-logo-silver.png" alt="Australia General Products" />
        <div><strong>{t.footer.company}</strong><p>{t.footer.tagline}</p></div>
        <div className="footer-links">
          <button type="button" onClick={() => setLegalView("terms")}>{t.footer.terms}</button>
          <button type="button" onClick={() => setLegalView("privacy")}>{t.footer.privacy}</button>
        </div>
      </div>
      <p className="copyright">{t.footer.copyright}</p>
    </footer>
  );

  const modals = (
    <>
      {ageGateOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setAgeGateOpen(false)}>
          <section className="age-modal" role="dialog" aria-modal="true" aria-labelledby="age-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" aria-label={t.ageGate.close} onClick={() => setAgeGateOpen(false)}>×</button>
            <span className="age-mark">18+</span>
            <p className="eyebrow">{t.ageGate.eyebrow}</p>
            <h2 id="age-title">{t.ageGate.titleLine1}<br />{t.ageGate.titleLine2}</h2>
            <p>{t.ageGate.body}</p>
            <div className="age-actions">
              <button type="button" onClick={openHealthWarningPage}>{t.ageGate.yes}</button>
              <button type="button" onClick={() => setAgeGateOpen(false)}>{t.ageGate.no}</button>
            </div>
          </section>
        </div>
      )}

      {legalView && (
        <div className="modal-backdrop legal-backdrop" role="presentation" onMouseDown={() => setLegalView(null)}>
          <section className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="legal-header">
              <div>
                <p className="eyebrow">{t.legal.eyebrow}</p>
                <h2 id="legal-title">{legalView === "terms" ? t.legal.termsTitle : t.legal.privacyTitle}</h2>
              </div>
              <button className="modal-close" type="button" aria-label={t.legal.close} onClick={() => setLegalView(null)}>×</button>
            </div>
            {legalView === "terms" ? <TermsContent lang={lang} /> : <PrivacyContent lang={lang} />}
          </section>
        </div>
      )}
    </>
  );

  if (page === "our-story") {
    return (
      <div className="site-shell story-page-shell">
        {renderLightHeader("our-story")}

        <main className="story-page-main">
          <section className="story-banner" aria-label={t.story.bannerAria}>
            <img className="story-banner-bg" src="./images/story-mountain-banner.jpg" alt="" aria-hidden="true" />
            <div className="story-banner-tint" />
            <div className="story-logos">
              <img className="story-logo-original" src="./images/gikban-original-transparent.png" alt="GikBan Original" />
              <span className="story-logo-divider" aria-hidden="true" />
              <img className="story-logo-calligraphy" src="./images/gikban-logo.png" alt="GikBan 極點" />
            </div>
          </section>

          <section className="story-editorial">
            <div className="story-container">
              <h1 className="story-title">{t.story.title}</h1>
              <p className="story-subtitle">{t.story.subtitle}</p>

              <div className="story-body">
                <p>
                  {t.story.introBefore}
                  <strong>{t.story.introBrand}</strong>
                  {t.story.introAfter}
                </p>

                <div className="story-meaning">
                  <h2>{t.story.meaningHeading}</h2>
                  <p><strong>{t.story.gikLabel}</strong>{t.story.gikText}</p>
                  <p><strong>{t.story.banLabel}</strong>{t.story.banBefore}<strong>{t.story.banHighlight}</strong>{t.story.banAfter}</p>
                  <p className="story-promise">{t.story.promiseBefore}<strong>{t.story.promiseBrand}</strong>{t.story.promiseAfter}</p>
                </div>
              </div>

              <div className="story-actions">
                <button className="button story-back-button" type="button" onClick={() => goHome()}>
                  <BackArrow /> {t.story.backHome}
                </button>
              </div>
            </div>
          </section>
        </main>

        {footer}
        {modals}
      </div>
    );
  }

  if (page === "product") {
    return (
      <div className="site-shell product-page-shell">
        {renderLightHeader("product")}

        <main className="product-page-main">
          <section className="restricted-callout restricted-callout-page" id="product">
            <div>
              <p className="eyebrow light">{t.product.eyebrow}</p>
              <h1>{t.product.title}</h1>
              <p>
                {t.product.body}
                {t.product.bodyLine2 && <><br />{t.product.bodyLine2}</>}
              </p>
            </div>
            <button className="button button-outline" type="button" onClick={() => setAgeGateOpen(true)}>{t.product.cta} <Arrow /></button>
          </section>
        </main>

        {footer}
        {modals}
      </div>
    );
  }

  if (page === "health-warning") {
    return (
      <div className="site-shell warning-page-shell">
        {renderLightHeader("health-warning")}

        <main className="warning-page-main">
          <section className="au-statutory-warning" aria-labelledby="au-warning-title">
            <div className="au-statutory-inner">
              <p className="au-warning-heading">{t.warning.heading}</p>
              <h1 id="au-warning-title" className="au-warning-statement">
                {t.warning.statement}
              </h1>
            </div>
          </section>

          <section className="regulated-product section" id="regulated-product">
            <div className="warning-copy">
              <p>{t.warning.compliance}</p>
              <ul>
                {t.warning.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p className="quitline">
                {t.warning.quitPrefix}
                <a href="tel:137848">13 7848</a>
                {t.warning.quitOr}
                <a href="https://www.health.gov.au/tobacco" target="_blank" rel="noreferrer">www.health.gov.au/tobacco</a>
              </p>
              <div className="warning-actions">
                <button className="button button-outline" type="button" onClick={() => goHome()}>
                  <BackArrow /> {t.warning.backHome}
                </button>
              </div>
            </div>
            <div className="product-gallery">
              <img className="product-gallery-wide" src="./images/gikban-back.jpg" alt={t.warning.stampAlt} />
              <img src="./images/gikban-trademark.jpg" alt={t.warning.trademarkAlt} />
              <img src="./images/gikban-cigarettes.jpg" alt={t.warning.packagingAlt} />
            </div>
          </section>
        </main>

        {footer}
        {modals}
      </div>
    );
  }

  if (page === "contact") {
    return (
      <div className="site-shell contact-page-shell">
        {renderLightHeader("contact")}

        <main className="contact-page-main">
          <section className="contact" id="contact">
            <div className="contact-banner">
              <img className="contact-banner-bg" src="./images/contact-banner-farm.jpg" alt="" aria-hidden="true" />
              <div className="contact-banner-shade" />
              <div className="contact-banner-content">
                <p className="eyebrow light">{t.contact.eyebrow}</p>
                <h1>{t.contact.titleLine1}<br />{t.contact.titleLine2}</h1>
              </div>
            </div>
            <div className="contact-grid section">
              <div className="contact-intro">
                <p>{t.contact.intro}</p>
                <a className="phone-link" href="tel:1800011981"><small>{t.contact.phoneLabel}</small>1 800 011 981</a>
                <div className="declaration">
                  <strong>{t.contact.declarationTitle}</strong>
                  <span>{t.contact.companyName}</span>
                  <span>{t.contact.acnAbn}</span>
                  <span>{t.contact.trademark}</span>
                </div>
              </div>
              <form className="contact-form" onSubmit={submitForm}>
                <div className="form-row">
                  <label>{t.contact.firstName}<input required name="firstName" autoComplete="given-name" /></label>
                  <label>{t.contact.lastName}<input required name="lastName" autoComplete="family-name" /></label>
                </div>
                <label>{t.contact.email}<input required type="email" name="email" autoComplete="email" /></label>
                <div className="form-row">
                  <label>{t.contact.company}<input name="company" /></label>
                  <label>{t.contact.position}<input name="position" /></label>
                </div>
                <label>{t.contact.phone}<input type="tel" name="phone" autoComplete="tel" /></label>
                <label>{t.contact.message}<textarea required name="message" rows={4} /></label>
                <label className="consent"><input required type="checkbox" /> <span>{t.contact.consent}</span></label>
                <button className="button button-dark" type="submit">{t.contact.submit} <Arrow /></button>
                {formSent && <p className="form-status" role="status">{t.contact.status}</p>}
              </form>
            </div>
          </section>
        </main>

        {footer}
        {modals}
      </div>
    );
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label={t.nav.homeAria} onClick={closeMenu}>
          <img src="./images/agp-logo-silver.png" alt="Australia General Products" />
        </a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label={t.nav.toggleMenu} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
          <a href="#about" onClick={closeMenu}>{t.nav.about}</a>
          <button type="button" onClick={openOurStoryPage}>{t.nav.story}</button>
          <button type="button" onClick={openProductPage}>{t.nav.product}</button>
          <button type="button" onClick={openContactPage}>{t.nav.contact}</button>
          {renderLangSwitcher(true)}
        </nav>
        {renderLangSwitcher()}
      </header>

      <main>
        <section className="hero" id="home">
          <img className="hero-bg" src="./images/hero-landscape.jpg" alt="" aria-hidden="true" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-kicker">{t.hero.kicker}</p>
            <h1>{t.hero.titleLine1}<br />{t.hero.titleLine2}</h1>
            <p className="hero-line">{t.hero.tagline}</p>
            <button className="button button-light" type="button" onClick={openOurStoryPage}>{t.hero.cta} <Arrow /></button>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-copy">
            <p className="eyebrow">{t.about.eyebrow}</p>
            <h2>{t.about.headingLine1}<br /><em>{t.about.headingLine2}</em></h2>
            <p className="lead">{t.about.lead}</p>
            <p>{t.about.body}</p>
          </div>
          <figure className="about-image">
            <img src="./images/about-landscape.jpg" alt={t.about.imageAlt} />
            <figcaption>{t.about.imageCaption}</figcaption>
          </figure>
        </section>
      </main>

      {footer}
      {modals}
    </div>
  );
}
