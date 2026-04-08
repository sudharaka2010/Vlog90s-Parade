import { useEffect, useRef } from "react";
import heroImage from "./assets/backgr.png";
import logoImage from "./assets/logo90.png";
import subjectImage from "./assets/sudharak2d.png";
import footerPortraitImage from "./assets/sudlugh.png";
import youtubeLogo from "./assets/YouTubeLogo.png";
import instagramLogo from "./assets/Intagramlogo.png";
import linkedinLogo from "./assets/LinkedInlogo.png";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Highlights", href: "#highlights" },
  { label: "Contact", href: "#contact" },
];

const highlights = [
  {
    title: "Retro Memory Lane",
    text: "The website now introduces Vlog 90s Parade as a place for revisiting old-school feelings, personal stories, and cultural throwbacks.",
  },
  {
    title: "Parade of Fun",
    text: "The bright layout and punchy wording push the brand toward cheerful entertainment instead of technical design explanation.",
  },
  {
    title: "Vlog Meets Podcast",
    text: "Across the page, the voice now feels more like a casual show where stories, opinions, and personality lead the experience.",
  },
];

const footerEmail = "vlog90sparade@gmail.com";

const socialLinks = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@sudharakalakshanthilakasiri",
    platform: "youtube",
    icon: youtubeLogo,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sudharaka_lakashan/",
    platform: "instagram",
    icon: instagramLogo,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sudharaka-thilakasiri-229575199/",
    platform: "linkedin",
    icon: linkedinLogo,
  },
];

function App() {
  const shellRef = useRef(null);

  useEffect(() => {
    const shell = shellRef.current;

    if (!shell) {
      return undefined;
    }

    let frameId = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const render = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      shell.style.setProperty("--float-x", current.x.toFixed(4));
      shell.style.setProperty("--float-y", current.y.toFixed(4));

      const xDelta = Math.abs(target.x - current.x);
      const yDelta = Math.abs(target.y - current.y);

      if (xDelta > 0.001 || yDelta > 0.001) {
        frameId = window.requestAnimationFrame(render);
      } else {
        frameId = 0;
      }
    };

    const startRender = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    const updateTarget = (clientX, clientY) => {
      const rect = shell.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;

      target.x = Math.max(-1, Math.min(1, x));
      target.y = Math.max(-1, Math.min(1, y));
      startRender();
    };

    const handlePointerMove = (event) => {
      updateTarget(event.clientX, event.clientY);
    };

    const resetTarget = () => {
      target.x = 0;
      target.y = 0;
      startRender();
    };

    shell.addEventListener("pointermove", handlePointerMove);
    shell.addEventListener("pointerleave", resetTarget);

    return () => {
      shell.removeEventListener("pointermove", handlePointerMove);
      shell.removeEventListener("pointerleave", resetTarget);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={shellRef}
      className="page-shell"
      style={{
        "--poster-image": `url(${heroImage})`,
        "--subject-image": `url(${subjectImage})`,
      }}
    >
      <div className="page-background" aria-hidden="true" />

      <header className="navbar">
        <a className="brand" href="#home">
          <img
            className="brand-logo"
            src={logoImage}
            alt="Vlog 90s Parade logo"
          />
          <span className="brand-copy">
            <strong>Vlog Parade</strong>
            <small>Old memories and fun talks</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#video">
          Watch Episode
        </a>
      </header>

      <main className="hero" id="home">
        <section className="hero-copy">
          <p className="eyebrow">Old memories, fun talks, podcast vibes</p>
          <h1>Vlog 90s Parade</h1>
          <p className="hero-text">
            Vlog 90s Parade is a colorful throwback space where old memories
            come back with fun entertainment and easy, talk-podcast energy. It
            feels like revisiting the best moments of the past through stories,
            laughter, reactions, and your own lively voice.
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#highlights">
              Explore Highlights
            </a>
            <a className="secondary-action" href="#video">
              Watch Episode
            </a>
          </div>

          <div className="hero-metrics">
            <article className="metric-card">
              <strong>Memory Recall</strong>
              <span>
                Classic stories and nostalgic details bring the retro feeling
                back instantly.
              </span>
            </article>
            <article className="metric-card">
              <strong>Fun Entertainment</strong>
              <span>
                The brand feels playful and energetic, built for laughs,
                reactions, and feel-good watching.
              </span>
            </article>
            <article className="metric-card">
              <strong>Talk Podcast</strong>
              <span>
                The tone stays natural and conversational, like a relaxed
                podcast mixed with creator-style vlogging.
              </span>
            </article>
          </div>
        </section>

        <div className="hero-figure-layer" aria-hidden="true">
          <div className="hero-figure-halo" />
          <div className="hero-figure" />
        </div>
      </main>

      <section className="info-ribbon" id="highlights">
        {highlights.map((item) => (
          <article className="info-card" key={item.title}>
            <p>{item.title}</p>
            <span>{item.text}</span>
          </article>
        ))}
      </section>

      <section className="video-section" id="video">
        <div className="video-copy">
          <p className="contact-label">Featured Episode</p>
          <h2>Watch the latest Vlog Parade episode on YouTube</h2>
          <p className="video-text">
            Each episode can carry retro memories, fun entertainment, and
            relaxed talk-podcast conversation inside the same bold 90s visual
            world.
          </p>
          <a
            className="secondary-action video-link"
            href="https://youtu.be/Xatms5SSpHQ?si=k7GHIQnLhaWq92w6"
            target="_blank"
            rel="noreferrer"
          >
            Open on YouTube
          </a>
        </div>

        <div className="video-frame-shell">
          <div className="video-frame">
            <iframe
              src="https://www.youtube.com/embed/Xatms5SSpHQ?si=k7GHIQnLhaWq92w6"
              title="Vlog Parade YouTube video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-stage">
          <div className="footer-strip">
            <div className="footer-left">
              <img
                className="footer-mark"
                src={logoImage}
                alt="Vlog 90s Parade logo"
              />

              <div className="footer-copy">
                <p className="footer-title">Vlog90s-Parade</p>
                <a className="footer-email" href={`mailto:${footerEmail}`}>
                  {footerEmail}
                </a>

                <div className="footer-socials" aria-label="Social links">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      className={`footer-social footer-social-${link.platform}`}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={link.label}
                    >
                      <img
                        className="footer-social-icon"
                        src={link.icon}
                        alt=""
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="footer-portrait-shell" aria-hidden="true">
            <img
              className="footer-portrait"
              src={footerPortraitImage}
              alt=""
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
