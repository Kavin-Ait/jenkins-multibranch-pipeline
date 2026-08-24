jsx
function App() {
  return (
    <div className="app">
      <div className="card">
        <div className="status">
          <span className="dot"></span>
          Application Online
        </div>

        <h1>Jenkins Multibranch Project</h1>

        <p className="subtitle">
          React Application Deployment
        </p>

        <div className="details">
          <div>
            <span>Environment</span>
            <strong>Staging</strong>
          </div>

          <div>
            <span>Application</span>
            <strong>React + Vite</strong>
          </div>

          <div>
            <span>Web Server</span>
            <strong>NGINX</strong>
          </div>

          <div>
            <span>Container</span>
            <strong>Docker</strong>
          </div>
        </div>

        <div className="pipeline">
          <span>GitHub</span>
          <span>→</span>
          <span>Jenkins</span>
          <span>→</span>
          <span>Docker</span>
          <span>→</span>
          <span>NGINX</span>
          <span>→</span>
          <span>React</span>
        </div>

        <p className="footer">
          CI/CD Pipeline Deployment Successful
        </p>
      </div>
    </div>
  );
}

export default App;