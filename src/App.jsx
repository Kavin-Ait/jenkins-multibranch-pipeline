jsx
function App() {
  return (
    <div className="page">

      <header className="header">
        <div className="logo">
          <div className="logo-box">D</div>
          <div>
            <h2>DevOps Platform</h2>
            <p>Jenkins Multibranch Project</p>
          </div>
        </div>

        <div className="status">
          <span className="status-dot"></span>
          System Online
        </div>
      </header>

      <main className="container">

        <section className="hero">
          <div className="hero-content">
            <p className="tag">STAGING ENVIRONMENT</p>

            <h1>
              Application Successfully
              <span> Deployed</span>
            </h1>

            <p className="description">
              Your React application is running successfully through the
              automated CI/CD deployment pipeline.
            </p>

            <div className="buttons">
              <div className="primary-btn">Deployment Active</div>
              <div className="secondary-btn">React Application</div>
            </div>
          </div>

          <div className="deployment-card">
            <div className="card-title">
              <span>Deployment Status</span>
              <span className="live">LIVE</span>
            </div>

            <div className="progress">
              <div className="progress-bar"></div>
            </div>

            <div className="deployment-row">
              <span>Application</span>
              <strong>React + Vite</strong>
            </div>

            <div className="deployment-row">
              <span>Web Server</span>
              <strong>NGINX</strong>
            </div>

            <div className="deployment-row">
              <span>Container</span>
              <strong>Docker</strong>
            </div>

            <div className="deployment-row">
              <span>Pipeline</span>
              <strong>Jenkins</strong>
            </div>
          </div>
        </section>

        <section className="section-title">
          <p>DEPLOYMENT PIPELINE</p>
          <h2>Application Delivery Flow</h2>
        </section>

        <section className="pipeline">

          <div className="pipeline-card">
            <div className="icon">G</div>
            <h3>GitHub</h3>
            <p>Source Code</p>
          </div>

          <div className="arrow">→</div>

          <div className="pipeline-card">
            <div className="icon">J</div>
            <h3>Jenkins</h3>
            <p>CI/CD Pipeline</p>
          </div>

          <div className="arrow">→</div>

          <div className="pipeline-card">
            <div className="icon">D</div>
            <h3>Docker</h3>
            <p>Containerization</p>
          </div>

          <div className="arrow">→</div>

          <div className="pipeline-card">
            <div className="icon">N</div>
            <h3>NGINX</h3>
            <p>Web Server</p>
          </div>

          <div className="arrow">→</div>

          <div className="pipeline-card">
            <div className="icon">R</div>
            <h3>React</h3>
            <p>Web Application</p>
          </div>

        </section>

        <section className="info-grid">

          <div className="info-card">
            <span className="info-label">ENVIRONMENT</span>
            <h3>Staging</h3>
            <p>Ready for application testing</p>
          </div>

          <div className="info-card">
            <span className="info-label">BUILD STATUS</span>
            <h3 className="success">Successful</h3>
            <p>Latest deployment completed</p>
          </div>

          <div className="info-card">
            <span className="info-label">DEPLOYMENT</span>
            <h3>Automated</h3>
            <p>Managed by Jenkins pipeline</p>
          </div>

        </section>

      </main>

      <footer>
        <p>Jenkins Multibranch CI/CD • React Application • Docker • NGINX</p>
      </footer>

    </div>
  );
}

export default App;