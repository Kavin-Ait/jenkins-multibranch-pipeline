jsx
function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <div className="brand">
          <div className="brand-logo">K</div>
          <div>
            <h3>KAVIN</h3>
            <span>DevOps Engineer</span>
          </div>
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#project">Project</a>
          <a href="#deployment">Deployment</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="about">
        <div className="hero-text">
          <p className="small-title">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Building.
            <br />
            Automating.
            <br />
            <span>Deploying.</span>
          </h1>

          <p className="hero-description">
            I work with cloud infrastructure, containerization and CI/CD
            automation to build reliable and scalable application deployments.
          </p>

          <div className="hero-buttons">
            <a href="#project" className="primary-button">
              View Project
            </a>

            <a href="#skills" className="outline-button">
              Technical Skills
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="terminal-top">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="terminal-content">
            <p>
              <span className="green">$</span> whoami
            </p>

            <h2>DevOps Engineer</h2>

            <p>
              <span className="green">$</span> status
            </p>

            <div className="online">
              <span className="online-dot"></span>
              Available &amp; Building
            </div>

            <p>
              <span className="green">$</span> deployment
            </p>

            <p className="terminal-value">
              GitHub → Jenkins → Docker → NGINX
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about-section">
        <div className="section-heading">
          <p>ABOUT</p>
          <h2>Cloud &amp; DevOps Focused</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              This project demonstrates an automated application deployment
              workflow using GitHub, Jenkins, Docker and NGINX.
            </p>

            <p>
              Source code changes are pushed to GitHub and handled through a
              Jenkins Multibranch Pipeline. Based on the selected branch,
              Jenkins connects to the corresponding environment and deploys
              the application automatically.
            </p>
          </div>

          <div className="about-stats">
            <div>
              <strong>3</strong>
              <span>Environments</span>
            </div>

            <div>
              <strong>1</strong>
              <span>CI/CD Pipeline</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Automated Deployment</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="skills-section" id="skills">
        <div className="section-heading">
          <p>TECHNICAL SKILLS</p>
          <h2>Tools &amp; Technologies</h2>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-icon">AWS</div>
            <h3>AWS</h3>
            <p>Cloud Infrastructure &amp; EC2</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">D</div>
            <h3>Docker</h3>
            <p>Containerization &amp; Deployment</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">J</div>
            <h3>Jenkins</h3>
            <p>CI/CD &amp; Automation</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">G</div>
            <h3>GitHub</h3>
            <p>Source Control &amp; Versioning</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">N</div>
            <h3>NGINX</h3>
            <p>Web Server &amp; Application Serving</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">L</div>
            <h3>Linux</h3>
            <p>Server Administration</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">&lt;/&gt;</div>
            <h3>React</h3>
            <p>Frontend Application</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">CI</div>
            <h3>CI/CD</h3>
            <p>Automated Build &amp; Deployment</p>
          </div>

        </div>
      </section>

      {/* Project */}
      <section className="project-section" id="project">
        <div className="section-heading">
          <p>FEATURED PROJECT</p>
          <h2>Jenkins Multibranch Deployment</h2>
        </div>

        <div className="project-card">

          <div className="project-info">
            <div className="project-badge">
              PROJECT • CI/CD
            </div>

            <h3>Automated React Application Deployment</h3>

            <p>
              A complete CI/CD deployment workflow that connects GitHub,
              Jenkins, Docker and NGINX to automatically deploy the React
              application across multiple environments.
            </p>

            <div className="technology-list">
              <span>AWS</span>
              <span>GitHub</span>
              <span>Jenkins</span>
              <span>Docker</span>
              <span>NGINX</span>
              <span>React</span>
            </div>
          </div>

          <div className="flow">
            <div className="flow-item">
              <div className="flow-number">01</div>
              <h4>GitHub</h4>
              <p>Source Code</p>
            </div>

            <div className="flow-line"></div>

            <div className="flow-item">
              <div className="flow-number">02</div>
              <h4>Jenkins</h4>
              <p>Pipeline</p>
            </div>

            <div className="flow-line"></div>

            <div className="flow-item">
              <div className="flow-number">03</div>
              <h4>Docker</h4>
              <p>Container</p>
            </div>

            <div className="flow-line"></div>

            <div className="flow-item">
              <div className="flow-number">04</div>
              <h4>NGINX</h4>
              <p>Web Server</p>
            </div>
          </div>

        </div>
      </section>

      {/* Deployment */}
      <section className="deployment-section" id="deployment">
        <div className="section-heading">
          <p>DEPLOYMENT STATUS</p>
          <h2>Environment Overview</h2>
        </div>

        <div className="environment-grid">

          <div className="environment-card">
            <div className="environment-top">
              <span>DEVELOPMENT</span>
              <span className="live-status">● ONLINE</span>
            </div>

            <h3>Development Server</h3>
            <p>Application testing environment</p>

            <div className="environment-footer">
              Docker + NGINX
            </div>
          </div>

          <div className="environment-card">
            <div className="environment-top">
              <span>RELEASE CANDIDATE</span>
              <span className="live-status">● ONLINE</span>
            </div>

            <h3>RC Server</h3>
            <p>Pre-production validation environment</p>

            <div className="environment-footer">
              Docker + NGINX
            </div>
          </div>

          <div className="environment-card">
            <div className="environment-top">
              <span>PRODUCTION</span>
              <span className="live-status">● ONLINE</span>
            </div>

            <h3>Production Server</h3>
            <p>Live application environment</p>

            <div className="environment-footer">
              Docker + NGINX
            </div>
          </div>

        </div>
      </section>

      {/* CI/CD Flow */}
      <section className="cicd-section">
        <div className="section-heading">
          <p>CI/CD WORKFLOW</p>
          <h2>From Code to Production</h2>
        </div>

        <div className="cicd-flow">

          <div className="cicd-step">
            <span>01</span>
            <h3>Code</h3>
            <p>Developer pushes changes to GitHub.</p>
          </div>

          <div className="cicd-step">
            <span>02</span>
            <h3>Pipeline</h3>
            <p>Jenkins detects the branch and starts deployment.</p>
          </div>

          <div className="cicd-step">
            <span>03</span>
            <h3>Build</h3>
            <p>Docker builds the React application image.</p>
          </div>

          <div className="cicd-step">
            <span>04</span>
            <h3>Deploy</h3>
            <p>Docker starts the application behind NGINX.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>
          <h3>KAVIN</h3>
          <p>DevOps • Cloud • Automation</p>
        </div>

        <p className="copyright">
          Jenkins Multibranch Project • React Application
        </p>
      </footer>

    </div>
  );
}

export default App;