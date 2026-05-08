<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Anne Mariel P. Caro — UI/UX Designer & Computer Engineering Student</title>
<meta name="description" content="Portfolio of Anne Mariel P. Caro — aspiring UI/UX Designer and 3rd Year BS Computer Engineering student at Marinduque State University." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="nav-wrap">
    <nav class="nav glass">
      <a href="#home" class="logo mono"><span class="cyan">&lt;</span>anne<span class="cyan"> /&gt;</span></a>
      <ul class="nav-links mono">
        <li><a href="#home" class="active">./home</a></li>
        <li><a href="#about">./about</a></li>
        <li><a href="#skills">./skills</a></li>
        <li><a href="#services">./services</a></li>
        <li><a href="#projects">./projects</a></li>
        <li><a href="#contact">./contact</a></li>
      </ul>
      <a href="#contact" class="btn btn-primary mono nav-cta">hire_me()</a>
      <button class="menu-btn" id="menuBtn" aria-label="Toggle menu">☰</button>
    </nav>
    <div class="mobile-menu glass mono" id="mobileMenu">
      <a href="#home">./home</a>
      <a href="#about">./about</a>
      <a href="#skills">./skills</a>
      <a href="#services">./services</a>
      <a href="#projects">./projects</a>
      <a href="#contact">./contact</a>
    </div>
  </header>

  <main>
    <!-- HERO -->
    <section id="home" class="hero">
      <canvas id="particles"></canvas>
      <div class="container hero-grid">
        <div class="reveal">
          <p class="mono cyan small">$ whoami</p>
          <h1>Anne Mariel <span class="text-gradient">P. Caro</span></h1>
          <p class="mono muted hero-role">
            <span class="green">const</span> <span class="cyan">role</span> = <span>"UI/UX Designer & Computer Engineering Student"</span>;
          </p>
          <p class="muted hero-desc">
            I build clean, user-centered digital experiences — blending hardware curiosity with software craft to design interfaces people actually enjoy.
          </p>
          <div class="cta">
            <a href="#projects" class="btn btn-primary mono">&gt; View My Work</a>
            <a href="#contact" class="btn btn-outline mono">&gt; Contact Me</a>
          </div>
          <div class="hero-stats mono">
            <div><span class="cyan">3rd</span> Year Student</div>
            <div><span class="cyan">5+</span> Skills</div>
            <div><span class="cyan">∞</span> Curiosity</div>
          </div>
        </div>
        <div class="reveal hero-photo-wrap">
          <div class="photo-glow"></div>
          <div class="photo-card glass">
            <div class="window-dots">
              <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
              <span class="mono small muted">~/profile.jpg</span>
            </div>
            <img src="profile.jpg" alt="Anne Mariel P. Caro" width="360" height="360" />
          </div>
        </div>
      </div>
    </section>

    <!-- ABOUT -->
    <section id="about" class="section">
      <div class="container">
        <div class="reveal section-head">
          <p class="mono cyan small">// about</p>
          <h2><span class="muted mono">#</span> About Me</h2>
          <div class="divider"></div>
        </div>
        <div class="grid-3">
          <div class="reveal glass card span-2">
            <p class="mono small muted">/* bio.md */</p>
            <p>I'm a 20-year-old aspiring <span class="cyan">UI/UX Designer</span> and <span class="cyan">Web Designer</span> currently pursuing a Bachelor of Science in Computer Engineering at <strong>Marinduque State University</strong>. My academic foundation spans both hardware and software, fueling a growing passion for crafting user-centered digital experiences.</p>
            <p class="muted">I approach problems with curiosity and care — always learning, always iterating. Whether it's wireframing a new flow or debugging a circuit, I value clarity, structure, and thoughtful design.</p>
            <div class="tags">
              <span class="tag">#analytical</span>
              <span class="tag">#creative</span>
              <span class="tag">#driven</span>
              <span class="tag">#detail-oriented</span>
            </div>
          </div>
          <div class="reveal glass card mono small json">
            <p class="muted">{</p>
            <p class="indent"><span class="cyan">"age"</span>: <span class="green">20</span>,</p>
            <p class="indent"><span class="cyan">"year"</span>: <span>"3rd Year"</span>,</p>
            <p class="indent"><span class="cyan">"degree"</span>: <span>"BS ComE"</span>,</p>
            <p class="indent"><span class="cyan">"university"</span>: <span>"Marinduque State"</span>,</p>
            <p class="indent"><span class="cyan">"focus"</span>: <span>"UI/UX & Web"</span></p>
            <p class="muted">}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SKILLS -->
    <section id="skills" class="section">
      <div class="container">
        <div class="reveal section-head">
          <p class="mono cyan small">// skills.json</p>
          <h2><span class="muted mono">#</span> Skills & Stack</h2>
          <div class="divider"></div>
        </div>
        <div class="grid-3" id="skillsGrid">
          <div class="reveal glass card span-2">
            <h3 class="mono cyan small">&lt;technical /&gt;</h3>
            <div class="skills">
              <div class="skill"><div class="skill-head mono small"><span>Circuit Design & Analysis</span><span class="cyan">78%</span></div><div class="skill-bar"><div class="skill-fill" data-level="78"></div></div></div>
              <div class="skill"><div class="skill-head mono small"><span>Digital Logic & Electronics</span><span class="cyan">80%</span></div><div class="skill-bar"><div class="skill-fill" data-level="80"></div></div></div>
              <div class="skill"><div class="skill-head mono small"><span>Data Structures & Algorithms</span><span class="cyan">72%</span></div><div class="skill-bar"><div class="skill-fill" data-level="72"></div></div></div>
              <div class="skill"><div class="skill-head mono small"><span>Computer Networking</span><span class="cyan">70%</span></div><div class="skill-bar"><div class="skill-fill" data-level="70"></div></div></div>
            </div>
          </div>
          <div class="reveal glass card">
            <h3 class="mono cyan small">&lt;soft /&gt;</h3>
            <ul class="bullets">
              <li><span class="green mono">▸</span> Problem-solving</li>
              <li><span class="green mono">▸</span> Critical Thinking</li>
              <li><span class="green mono">▸</span> Teamwork</li>
              <li><span class="green mono">▸</span> Time Management</li>
              <li><span class="green mono">▸</span> Communication</li>
            </ul>
          </div>
          <div class="reveal glass card span-3">
            <h3 class="mono cyan small">&lt;tools /&gt;</h3>
            <div class="chip-row">
              <span class="chip">MS Office</span>
              <span class="chip">Google Workspace</span>
              <span class="chip">Arduino</span>
              <span class="chip">Raspberry Pi</span>
              <span class="chip">MATLAB</span>
              <span class="chip">HTML</span>
              <span class="chip">CSS</span>
              <span class="chip">JavaScript</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="services" class="section">
      <div class="container">
        <div class="reveal section-head">
          <p class="mono cyan small">// services()</p>
          <h2><span class="muted mono">#</span> What I Do</h2>
          <div class="divider"></div>
        </div>
        <div class="grid-4">
          <div class="reveal glass card service">
            <div class="service-icon mono">◐</div>
            <h3>UI/UX Design</h3>
            <p class="muted small">Wireframes, prototypes and user flows centered on real user needs.</p>
            <p class="mono tiny muted">./service_01</p>
          </div>
          <div class="reveal glass card service">
            <div class="service-icon mono">◧</div>
            <h3>Web Design</h3>
            <p class="muted small">Responsive websites and landing pages with modern aesthetics.</p>
            <p class="mono tiny muted">./service_02</p>
          </div>
          <div class="reveal glass card service">
            <div class="service-icon mono">&lt;/&gt;</div>
            <h3>Front-End Development</h3>
            <p class="muted small">Implementation in clean, semantic HTML, CSS and JavaScript.</p>
            <p class="mono tiny muted">./service_03</p>
          </div>
          <div class="reveal glass card service">
            <div class="service-icon mono">✦</div>
            <h3>UI Improvement</h3>
            <p class="muted small">Audits and optimizations to elevate clarity, flow and usability.</p>
            <p class="mono tiny muted">./service_04</p>
          </div>
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    <section id="projects" class="section">
      <div class="container">
        <div class="reveal section-head">
          <p class="mono cyan small">// projects/</p>
          <h2><span class="muted mono">#</span> Featured Work</h2>
          <div class="divider"></div>
        </div>
        <div class="grid-5">
          <div class="reveal glass card span-3">
            <div class="mockup">
              <div class="mockup-grid">
                <div>screen_1</div><div>screen_2</div><div>screen_3</div>
                <div>screen_4</div><div>screen_5</div><div>screen_6</div>
              </div>
              <div class="mockup-overlay"></div>
            </div>
            <button class="link-btn mono small cyan" id="openGallery">&gt; open_gallery()</button>
          </div>
          <div class="reveal glass card span-2">
            <p class="mono tiny muted">// featured_project</p>
            <h3 class="project-title">Hotel Booking System</h3>
            <p class="mono small cyan">UI/UX Design Case Study</p>
            <p class="muted">A complete UI/UX design for a hotel booking application — from wireframes and user flows to high-fidelity mockups. Focused on simple navigation, clear hierarchy, and an intuitive booking journey.</p>
            <ul class="bullets">
              <li><span class="green mono">▸</span> Wireframes & user flows</li>
              <li><span class="green mono">▸</span> High-fidelity UI mockups</li>
              <li><span class="green mono">▸</span> Interactive prototype</li>
            </ul>
            <div class="tags">
              <span class="tag">#ui_design</span>
              <span class="tag">#ux_research</span>
              <span class="tag">#prototype</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="section">
      <div class="container">
        <div class="reveal section-head">
          <p class="mono cyan small">// contact()</p>
          <h2><span class="muted mono">#</span> Get In Touch</h2>
          <div class="divider"></div>
        </div>
        <div class="grid-2">
          <div class="reveal glass card contact-info">
            <p class="mono small muted">/* reach_me */</p>
            <div class="info-row"><span class="cyan mono">@</span><div><p class="mono tiny muted">email</p><a href="mailto:annemarielcaro016@gmail.com">annemarielcaro016@gmail.com</a></div></div>
            <div class="info-row"><span class="cyan mono">☎</span><div><p class="mono tiny muted">phone</p><a href="tel:09998180867">09998180867</a></div></div>
            <div class="info-row"><span class="cyan mono">⌖</span><div><p class="mono tiny muted">location</p><p>Marinduque, Philippines</p></div></div>
            <div class="status mono tiny muted"><span class="green">●</span> available for collaboration</div>
          </div>
          <form class="reveal glass card" id="contactForm" novalidate>
            <div class="field">
              <label class="mono tiny muted">name</label>
              <input name="name" placeholder="Your name" />
              <p class="err mono tiny" data-err="name"></p>
            </div>
            <div class="field">
              <label class="mono tiny muted">email</label>
              <input name="email" type="email" placeholder="you@example.com" />
              <p class="err mono tiny" data-err="email"></p>
            </div>
            <div class="field">
              <label class="mono tiny muted">message</label>
              <textarea name="message" rows="5" placeholder="Tell me about your project..."></textarea>
              <p class="err mono tiny" data-err="message"></p>
            </div>
            <button type="submit" class="btn btn-primary mono full">send_message()</button>
            <p class="status-msg mono tiny green" id="formStatus"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-row">
      <p class="mono tiny muted"><span class="cyan">©</span> <span id="year"></span> — Designed & Built by <span class="footer-name">Anne Mariel P. Caro</span></p>
      <p class="mono tiny muted">&lt;built with html · css · js /&gt;</p>
    </div>
  </footer>

  <!-- GALLERY MODAL -->
  <div class="modal" id="galleryModal" hidden>
    <div class="modal-card glass">
      <div class="modal-head">
        <h3 class="mono small cyan">~/hotel-booking/screens</h3>
        <button id="closeGallery" aria-label="Close">✕</button>
      </div>
      <div class="modal-grid">
        <div>Screen 1</div><div>Screen 2</div><div>Screen 3</div>
        <div>Screen 4</div><div>Screen 5</div><div>Screen 6</div>
      </div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>
