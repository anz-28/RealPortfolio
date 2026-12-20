import { MotionConfig, motion } from 'motion/react';

const projects = [
  {
    number: '01',
    name: 'Webchat',
    type: 'WEB APPLICATION',
    description:
      'A real-time web chat experience designed to make conversations feel simple, quick, and considered.',
    tags: ['React', 'JavaScript', 'WebSocket', 'Encryption', 'Google Auth'],
    mark: '↗',
    className: 'project-chat',
    href: 'https://chatappanz.vercel.app/',
  },
  {
    number: '02',
    name: 'E-commerce',
    type: 'FULL-STACK PRODUCT',
    description:
      'A complete storefront experience, from browsing products to a streamlined shopping flow.',
    tags: ['Fullstack', 'Web', 'Commerce', 'Supabase'],
    mark: '◈',
    className: 'project-commerce',
    href: 'https://anzstore.vercel.app/',
  },
  {
    number: '03',
    name: 'Threat detection',
    type: 'MACHINE LEARNING',
    description:
      'A neural-network threat detection project exploring an architecture I proposed and developed.',
    tags: ['Python', 'Neural networks', 'Research'],
    mark: '⌁',
    className: 'project-ml',
  },
];

const revealProps = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow-icon">
      <path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <>
      <motion.header
        className="site-header"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <a className="wordmark" href="#home" aria-label="Anz, home">
          anz<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </motion.header>

      <main>
        <section className="hero section-shell" id="home">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow"><span>PORTFOLIO / 2025—26</span></p>
            <h1>
              Stagnation
              <br />
              pollutes,
              <br />
              <span className="accent-word">keep the flow</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-summary">
                I&apos;m Anz — a computer science student and developer working across the
                full stack, machine learning, and everything in between.
              </p>
              <a className="text-link" href="#work">
                EXPLORE MY WORK <span>↓</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            role="img"
            aria-label="Illustration of a coffee mug"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg className="coffee-illustration" viewBox="0 0 400 400" aria-hidden="true">
              <defs>
                <radialGradient id="coffee-glow">
                  <stop stopColor="#278856" stopOpacity=".24" />
                  <stop offset="1" stopColor="#278856" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="coffee-mug-fill" x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#1c3825" />
                  <stop offset=".18" stopColor="#3e6849" />
                  <stop offset=".5" stopColor="#5a8263" />
                  <stop offset=".82" stopColor="#3e6849" />
                  <stop offset="1" stopColor="#1c3825" />
                </linearGradient>
                <linearGradient id="coffee-mug-shade" x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#14231a" stopOpacity=".68" />
                  <stop offset=".16" stopColor="#14231a" stopOpacity=".16" />
                  <stop offset=".5" stopColor="#14231a" stopOpacity="0" />
                  <stop offset=".84" stopColor="#14231a" stopOpacity=".16" />
                  <stop offset="1" stopColor="#14231a" stopOpacity=".68" />
                </linearGradient>
                <clipPath id="coffee-cup-shape">
                  <path d="M120 147c3 55 4 113 18 137 10 18 32 25 62 25s52-7 62-25c14-24 15-82 18-137z" />
                </clipPath>
              </defs>
              <circle cx="200" cy="200" r="150" fill="url(#coffee-glow)" />
              <g className="coffee-mug" transform="translate(-20 -20) scale(1.1)">
                <path d="M271 174c77-17 81 96-3 80" transform="translate(5 7)" fill="none" stroke="#101811" strokeOpacity=".8" strokeWidth="34" strokeLinecap="round" />
                <path d="M271 174c77-17 81 96-3 80" fill="none" stroke="#638b6b" strokeWidth="30" strokeLinecap="round" />
                <path d="M271 174c77-17 81 96-3 80" fill="none" stroke="#263b2c" strokeWidth="15" strokeLinecap="round" />
                <path d="M120 147c3 55 4 113 18 137 10 18 32 25 62 25s52-7 62-25c14-24 15-82 18-137z" transform="translate(5 7)" fill="#101811" fillOpacity=".7" />
                <path d="M120 147c3 55 4 113 18 137 10 18 32 25 62 25s52-7 62-25c14-24 15-82 18-137z" fill="none" stroke="#638b6b" strokeWidth="12" strokeLinejoin="round" />
                <path d="M120 147c3 55 4 113 18 137 10 18 32 25 62 25s52-7 62-25c14-24 15-82 18-137z" fill="url(#coffee-mug-fill)" stroke="#17231b" strokeWidth="4" strokeLinejoin="round" />
                <rect x="118" y="145" width="164" height="168" fill="url(#coffee-mug-shade)" clipPath="url(#coffee-cup-shape)" />
                <ellipse cx="200" cy="148" rx="84" ry="21" fill="#638b6b" />
                <ellipse cx="200" cy="148" rx="78" ry="17" fill="#18231b" stroke="#17231b" strokeWidth="2" />
                <ellipse cx="200" cy="148" rx="66" ry="10" fill="#d8c6a2" />
                <path d="M139 148c18-8 42-11 62-9" fill="none" stroke="#f1e4c6" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round" />
                <path className="coffee-steam steam-one" d="M164 142c-11-15 12-19 2-36" fill="none" stroke="#72d891" strokeOpacity="1" strokeWidth="3" strokeLinecap="round" />
                <path className="coffee-steam steam-two" d="M198 142c-12-17 13-21 2-40" fill="none" stroke="#72d891" strokeOpacity="1" strokeWidth="3" strokeLinecap="round" />
                <path className="coffee-steam steam-three" d="M229 142c-11-15 12-20 2-36" fill="none" stroke="#72d891" strokeOpacity="1" strokeWidth="3" strokeLinecap="round" />
              </g>
            </svg>
          </motion.div>
          <motion.div
            className="hero-index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span className="index-line" /><span>01 — 04</span>
          </motion.div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        <section className="work-section section-shell" id="work">
          <motion.div className="section-heading" {...revealProps}>
            <div>
              <p className="section-kicker">01 / SELECTED WORK</p>
              <h2>A few things I&apos;ve <span>built.</span></h2>
            </div>
            <p className="heading-note">A few experiments in turning<br />interesting problems into real things.</p>
          </motion.div>

          <div className="project-list">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card ${project.className}`}
                key={project.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                {project.href && (
                  <a
                    className="project-card-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name} project in a new tab`}
                  />
                )}
                <div className="project-visual">
                  <span className="visual-index">PROJECT / {project.number}</span>
                  <span className="visual-mark" aria-hidden="true">{project.mark}</span>
                  {project.className === 'project-chat' && (
                    <div className="chat-ui" aria-hidden="true">
                      <span className="chat-sidebar"><i /><i /><i /></span>
                      <span className="chat-message message-a" />
                      <span className="chat-message message-b" />
                      <span className="chat-message message-c" />
                      <span className="chat-input" />
                    </div>
                  )}
                  {project.className === 'project-commerce' && (
                    <div className="shop-ui" aria-hidden="true">
                      <span className="shop-topline" />
                      <span className="shop-product product-a" />
                      <span className="shop-product product-b" />
                      <span className="shop-product product-c" />
                      <span className="shop-label">OBJECTS FOR<br />EVERY DAY</span>
                    </div>
                  )}
                  {project.className === 'project-ml' && (
                    <div className="network-ui" aria-hidden="true">
                      <svg className="network-svg" viewBox="0 0 200 160" preserveAspectRatio="xMidYMid meet">
                        <g className="network-connections">
                          <path d="M30 35 100 20M30 35 100 60M30 35 100 100M30 35 100 140M30 80 100 20M30 80 100 60M30 80 100 100M30 80 100 140M30 125 100 20M30 125 100 60M30 125 100 100M30 125 100 140" />
                          <path d="M100 20 170 45M100 20 170 85M100 20 170 125M100 60 170 45M100 60 170 85M100 60 170 125M100 100 170 45M100 100 170 85M100 100 170 125M100 140 170 45M100 140 170 85M100 140 170 125" />
                        </g>
                        <g className="network-nodes">
                          <circle cx="30" cy="35" r="6" />
                          <circle cx="30" cy="80" r="6" />
                          <circle cx="30" cy="125" r="6" />
                          <circle cx="100" cy="20" r="7" />
                          <circle cx="100" cy="60" r="7" />
                          <circle cx="100" cy="100" r="7" />
                          <circle cx="100" cy="140" r="7" />
                          <circle cx="170" cy="45" r="6" />
                          <circle cx="170" cy="85" r="6" />
                          <circle cx="170" cy="125" r="6" />
                        </g>
                      </svg>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <div className="project-title-line">
                    <div>
                      <p className="project-type">{project.type}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <span className="project-number">{project.number}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <ul className="tag-list" aria-label={`${project.name} technologies`}>
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-shell about-grid">
            <motion.div className="about-intro" {...revealProps}>
              <p className="section-kicker">02 / A LITTLE ABOUT ME</p>
              <h2>I like<br /><span>coffee</span></h2>
              <p className="about-description">
                Currently pursuing a B.Tech in Computer Science. I like understanding
                how things work, then building something useful with what I learn.
                Equally at home styling a component, shaping an API, or training a model.
              </p>
              <div className="education-note">
                <span className="education-icon">✳</span>
                <span><small>CURRENTLY STUDYING</small><strong>B.Tech · Computer Science</strong></span>
              </div>
            </motion.div>
            <motion.div className="coffee-joke" {...revealProps} transition={{ ...revealProps.transition, delay: 0.12 }}>
              <blockquote className="coffee-joke-content">
                <p>Why did the coffee file a police report?</p>
                <p className="coffee-joke-answer">It got mugged.</p>
              </blockquote>
            </motion.div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <motion.div className="contact-topline" {...revealProps}>
            <p className="section-kicker">04 / HAVE A GOOD ONE IN MIND?</p>
            <span className="contact-crosshair" aria-hidden="true">✳</span>
          </motion.div>
          <motion.div className="contact-content" {...revealProps}>
            <h2>Let&apos;s make<br /><span>it real.</span></h2>
            <div className="contact-aside">
              <p>Open to commissions, collaborations, and ideas worth building. Have a project in mind?</p>
              <a href="mailto:anzmhry@gmail.com" className="contact-link">
                EMAIL ME <ArrowIcon />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <motion.footer className="site-footer section-shell" {...revealProps}>
        <a className="wordmark" href="#home" aria-label="Back to top">anz<span>.</span></a>
        <a href="https://github.com/anz-28" target="_blank" rel="noreferrer" className="footer-social">
          GITHUB <ArrowIcon />
        </a>
      </motion.footer>
      </>
    </MotionConfig>
  );
}

export default App;
