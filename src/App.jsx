import { useState } from 'react';

const Arrow = ({ diagonal = false }) => <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;

const projects = [
  {
    number: '01',
    type: 'BEAUTY & PERSONAL BRAND',
    title: 'Touch by Mercy',
    description: 'A refined digital home for a makeup artist — designed to make the work the focus and enquiries feel effortless.',
    tags: ['Brand presence', 'Portfolio', 'Mobile-first'],
    className: 'beauty',
    photo: './photos/makeup.jpg',
    alt: 'Makeup brushes on a white table',
    mark: 'TM',
    caption: 'Beauty, with a point of view.'
  },
  {
    number: '02',
    type: 'HOSPITALITY & FOOD',
    title: 'Zanzibar Café',
    description: 'A warm, appetite-led café experience that brings the menu, atmosphere and story together.',
    tags: ['Hospitality', 'Menu design', 'Visual storytelling'],
    className: 'cafe',
    photo: './photos/cafe.jpg',
    alt: 'A café counter',
    mark: 'ZC',
    caption: 'A taste worth discovering.'
  },
  {
    number: '03',
    type: 'SPORT & COMMUNITY',
    title: 'Football Central',
    description: 'A content-first football experience with clear navigation, strong hierarchy and room to grow.',
    tags: ['Content layout', 'Responsive UI', 'Frontend'],
    className: 'football',
    photo: './photos/football.jpg',
    alt: 'Two football teams lined up before kick-off',
    mark: 'FC',
    caption: 'For the love of the game.'
  }
];

const games = [
  { href: './arcade/chess.html', title: 'Royal Chess', text: 'Play a computer opponent with three strengths and the full rules of chess.', photo: './photos/coffee.jpg' },
  { href: './arcade/siege.html', title: 'Star Siege', text: 'A space shooter with upgrades, shields, bombs and a warlord every fifth wave.', photo: './photos/mountains.jpg' },
  { href: './arcade/citadel.html', title: 'Citadel Defence', text: 'Place, upgrade and sell towers to hold the gate for twenty waves.', photo: './photos/addis.jpg' }
];

const services = [
  { n: '01', title: 'Web design & development', text: 'Fast, responsive websites that make your business look credible and give visitors a clear next step.' },
  { n: '02', title: 'Landing pages', text: 'Focused pages for a product, service or campaign — built around one clear message and action.' },
  { n: '03', title: 'Digital experiences', text: 'Thoughtful interfaces, practical automation ideas and small tools that make everyday work simpler.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement"><span className="pulse" /> INDEPENDENT DIGITAL STUDIO <span className="announcement-divider">/</span> BUILDING WITH PURPOSE</div>
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Infinity AI Tech home">
          <span className="brand-mark"><span>∞</span></span>
          <span className="brand-name">INFINITY<span>AI TECH</span></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#arcade" onClick={closeMenu}>Arcade</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a project <Arrow diagonal /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> DIGITAL THAT MOVES YOU FORWARD</div>
            <h1>Make your next<br />move <span className="gradient-text">matter.</span></h1>
            <p className="hero-lead">We build thoughtful websites and digital experiences that help ambitious businesses show up with confidence.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Let’s build something <Arrow diagonal /></a>
              <a className="text-link" href="#work">Explore selected work <Arrow /></a>
            </div>
            <div className="hero-note"><span className="note-line" /> CLEAR THINKING. CONSIDERED DESIGN. SOLID EXECUTION.</div>
          </div>
          <div className="hero-art" aria-label="A desk with a laptop and notebook, framed by geometric shapes">
            <img className="hero-photo" src="./photos/workspace.jpg" alt="" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core"><span className="core-symbol">∞</span><span className="core-caption">IDEAS INTO<br />EXPERIENCE</span></div>
            <div className="art-chip chip-top">DESIGN <b>＋</b> BUILD</div>
            <div className="art-chip chip-bottom"><span className="chip-dot" /> MADE FOR WHAT’S NEXT</div>
            <div className="art-cross cross-one">＋</div><div className="art-cross cross-two">✳</div>
          </div>
          <div className="hero-bottom"><span>BASED IN ETHIOPIA</span><span className="hero-bottom-center">WORKING WITH AMBITION, EVERYWHERE</span><a href="#services">SCROLL TO EXPLORE ↓</a></div>
        </section>

        <section className="intro-strip">
          <div className="section-shell intro-inner"><p>GOOD DIGITAL WORK<br /><span>SHOULD DO MORE.</span></p><p className="intro-detail">It should earn attention, build trust and make the next step obvious. That’s the standard we bring to every project.</p><div className="intro-star">✳</div></div>
        </section>

        <section className="section-shell section-block" id="services">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div><h2>Useful by design.<br /><span className="muted-heading">Built to perform.</span></h2></div><p className="section-intro">From the first impression to the final click, every detail has a job to do.</p></div>
          <div className="service-list">{services.map((service) => <article className="service-row" key={service.n}><span className="service-number">{service.n}</span><h3>{service.title}</h3><p>{service.text}</p><span className="service-arrow"><Arrow diagonal /></span></article>)}</div>
        </section>

        <section className="work-section" id="work">
          <div className="section-shell section-block">
            <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK & CONCEPTS</div><h2>Ideas, made <span className="gradient-text">visible.</span></h2></div><p className="section-intro">A look at the kinds of digital experiences we’re shaping. Some are concept explorations and works in progress.</p></div>
            <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}>
              <div className={'project-visual ' + project.className}>
                <img className="project-photo" src={project.photo} alt={project.alt} loading="lazy" />
                <div className="project-visual-top"><span>{project.number} / CONCEPT</span><span className="visual-spark">✳</span></div>
                <div className="project-monogram">{project.mark}</div><div className="project-visual-caption">{project.caption}</div>
                <div className="visual-frame"><span /><span /><span /></div>
              </div>
              <div className="project-meta"><span>{project.type}</span><span>CONCEPT / EXPLORATION</span></div>
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </article>)}</div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'20px',flexWrap:'wrap',marginTop:'34px',padding:'24px',border:'1px solid #293440',background:'#0d131d'}}>
              <div><div className="eyebrow">FOUR INDUSTRIES / FOUR EXPERIENCES</div><h3 style={{fontFamily:'Manrope',fontSize:'20px',margin:'10px 0 5px'}}>Explore our website concepts.</h3><p style={{color:'#aab4c1',fontSize:'12px',margin:0}}>Dental · Boutique hotel · Legal · Restaurant</p></div>
              <a className="button button-primary" href="./showcase/">View all concepts <Arrow diagonal /></a>
            </div>
          </div>
        </section>

        <section className="section-shell section-block" id="arcade">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE ARCADE</div><h2>Built to be <span className="gradient-text">played.</span></h2></div><p className="section-intro">Original browser games written in plain JavaScript. No installs, no trackers.</p></div>
          <div className="arcade-grid">{games.map((game) => <a className="arcade-card" href={game.href} key={game.title}><img src={game.photo} alt="" loading="lazy" /><h3>{game.title}</h3><p>{game.text}</p><span>Play now <Arrow /></span></a>)}</div>
        </section>

        <section className="section-shell section-block approach-section" id="approach">
          <div className="approach-visual"><div className="approach-ring"><span>THINK</span><b>✳</b><span>MAKE</span></div><div className="approach-label">A BETTER WAY<br />TO BUILD DIGITAL.</div></div>
          <div className="approach-copy"><div className="eyebrow"><span className="eyebrow-line" /> HOW WE THINK</div><h2>Small details.<br /><span className="gradient-text">Real difference.</span></h2><p>Great work isn’t about adding more. It’s about understanding what matters, removing friction and making every part feel intentional.</p>
            <div className="principles"><div><span>01</span><p><b>Start with clarity</b><br />Understand the goal before choosing the tools.</p></div><div><span>02</span><p><b>Design for people</b><br />Make the experience simple, clear and useful.</p></div><div><span>03</span><p><b>Build for the long run</b><br />Create a strong foundation that can evolve.</p></div></div>
          </div>
        </section>

        <section className="contact-section" id="contact"><div className="section-shell contact-inner"><div className="eyebrow"><span className="eyebrow-line" /> HAVE A GOOD IDEA?</div><h2>Let’s give it<br /><span className="gradient-text">a digital home.</span></h2><p>Tell us what you’re building, what isn’t working, or what you want to make possible. We’ll take it from there.</p><a className="button button-primary" href="https://github.com/infinityaitech" target="_blank" rel="noreferrer">Connect on GitHub <Arrow diagonal /></a><div className="contact-orbit" aria-hidden="true">∞</div></div></section>
      </main>

      <footer className="site-footer"><div className="section-shell footer-top"><a className="brand" href="#top"><span className="brand-mark"><span>∞</span></span><span className="brand-name">INFINITY<span>AI TECH</span></span></a><p>Thoughtful digital. Built with intention.</p><a href="https://github.com/infinityaitech/infinityaitech.github.io/blob/main/CREDITS.md" className="back-top">PHOTO CREDITS</a><a href="#top" className="back-top">BACK TO TOP ↑</a></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} INFINITY AI TECH</span><span>INDEPENDENT DIGITAL STUDIO · ETHIOPIA</span><a href="https://github.com/infinityaitech" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a></div></footer>
    </>
  );
}

export default App;