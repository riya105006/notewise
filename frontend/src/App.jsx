import "./App.css";
import logo from "./assets/logo.png";

function App() {
  return (
    <div className="landing-page">
      <header className="header">
        <div className="logo">
          <img src={logo} alt="NoteWise Logo"/>
        </div>
        <nav className="nav-links">
          <a href="#">Features</a>
          <a href="#">How It Works</a>
          <a href="#">Pricing</a>
        </nav>
        <div className="auth-buttons">
          <button className="btn btn-primary">Log in</button>
          <button className="btn btn-secondary">Sign up free</button>
        </div>
        <button className="menu-btn">☰</button>
      </header>

      <main className="main">
        <div className="info">
        <span className="badge">
          ✨ AI-powered study assistant
        </span>
        <h1>Turn Your Notes Into<span id="knowledge"> Knowledge</span></h1>
        <p className="para">
          Upload your study notes and let NoteWise do the heavy lifting. Get AI<br /> 
          summaries, smart quizzes, and revision sheets — all in seconds.
        </p>
        <div className="cta-buttons">
          <button className="btn btn-primary">
            Get Started Free <span className="arrow">&rarr;</span>
          </button>
          <button className="btn btn-secondary">Log in to your account</button>
          </div>
        </div>
        
        <div className="preview-card">
          {/* Top Window Header Bar */}
          <div className="window-header">
            {/* Fixed typo: changed class to className */}
            <div className="window-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="search-bar-mock"></div>
          </div>

          {/* Tab Navigation */}
          <div className="tab-navigation">
            <button className="tab tab-active">Summary</button>
            <button className="tab">Key Concepts</button>
            <button className="tab">Revision Sheet</button>
          </div>

          {/* Skeleton Text Lines Placeholder */}
          <div className="skeleton-content">
            <div className="skeleton-line line-75"></div>
            <div className="skeleton-line line-50"></div>
            <div className="skeleton-line line-85"></div>
            <div className="skeleton-line line-45"></div>
            <div className="skeleton-line line-65"></div>
          </div>
        </div>

        <div className="brief">
          <h2>Everything you need to study better</h2>
          <p className="para">NoteWise gives you a full study toolkit — powered by AI, designed for students.</p>
          
          <section className="features-section">
            <div className="features-grid">
              
              {/* Card 1: AI Summaries */}
              <div className="feature-card">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 21l-.813-5.096L3 15l5.096-.813L9 9l.813 5.096L15 15l-5.096.813ZM18.25 5.25l-.438 1.813a.75.75 0 0 1-.562.562l-1.813.438 1.813.438a.75.75 0 0 1 .562.562l.438 1.813.438-1.813a.75.75 0 0 1 .562-.562l1.813-.438-1.813-.438a.75.75 0 0 1-.562-.562L18.25 5.25Z" />
                  </svg>
                </div>
                <h3>AI Summaries</h3>
                <p>Get concise, intelligent summaries of your notes in seconds. No more re-reading 50 pages the night before an exam.</p>
              </div>

              {/* Card 2: Smart Quizzes */}
              <div className="feature-card">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0M13.5 3a3.375 3.375 0 0 0-3.375 3.375V15a3.375 3.375 0 0 0 6.75 0V6.375A3.375 3.375 0 0 0 13.5 3Z" />
                  </svg>
                </div>
                <h3>Smart Quizzes</h3>
                <p>Auto-generated MCQs tailored to your material. Test yourself and track what you know — and what you need to review.</p>
              </div>

              {/* Card 3: Revision Sheets */}
              <div className="feature-card">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                  </svg>
                </div>
                <h3>Revision Sheets</h3>
                <p>Structured, exam-ready revision notes extracted from your uploads. Print them, study them, ace your tests.</p>
              </div>

            </div>
          </section>
          
        </div>
        <section className="works">
          <h2>How it works</h2>
          <p>Three simple steps from notes to exam-ready in minutes.</p>

          <div className="steps-container">

            <div className="step">
              <div className="step-icon">📤</div>
              <span>STEP 01</span>
              <h3>Upload Your Notes</h3>
              <p>Drop in a PDF,<br></br> DOCX, or TXT file.</p>
            </div>

            <div className="step">
              <div className="step-icon">⚡</div>
              <span>STEP 02</span>
              <h3>AI Does the Work</h3>
              <p>AI extracts key information automatically.</p>
            </div>

            <div className="step">
              <div className="step-icon">📖</div>
              <span>STEP 03</span>
              <h3>Study Smarter</h3>
              <p>Review summaries and quizzes.</p>
            </div>

        </div>
      </section>
      <div className="ready">
        <h2>Ready to study smarter?</h2>
        <button className="btn btn-third">Create your account</button>
      </div>
      </main>
      <footer className="footer">
  <div className="footer-content">

    <div className="footer-brand">
      <img src={logo} alt="NoteWise Logo" />
      <p>Study smarter with AI-powered summaries, quizzes, and revision sheets.</p>
    </div>

    <div className="footer-links">
      <h4>Product</h4>
      <a href="#">Features</a>
      <a href="#">Pricing</a>
      <a href="#">How It Works</a>
    </div>

    <div className="footer-links">
      <h4>Resources</h4>
      <a href="#">Blog</a>
      <a href="#">Help Center</a>
      <a href="#">Contact</a>
    </div>

    <div className="footer-links">
      <h4>Legal</h4>
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
    </div>

  </div>

      <div className="footer-bottom">
        <p>© 2026 NoteWise. All rights reserved.</p>
      </div>
    </footer>
      
      
    </div>
  );
}

export default App;