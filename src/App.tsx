import { useState } from 'react';
import { 
  BarChart3, 
  ExternalLink, 
  Github, 
  Mail, 
  Linkedin, 
  TrendingUp,
  ShieldAlert,
  CloudSun,
  Database,
  LayoutDashboard,
  Calendar,
  MessageCircle
} from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'engineering' | 'bi'>('all');

  // Universal mailto (works with Outlook / default email clients)
  const auditMail =
    "mailto:eliasinsights@proton.me?subject=Free%20Financial%20Data%20Audit&body=Hi%20Elias%2C%0D%0A%0D%0AWe%27d%20like%20a%20free%20financial%20data%20audit.%20Here%27s%20some%20context%20about%20our%20business%20and%20data%3A%0D%0A";

  // THE GMAIL HACK: This opens Gmail directly in the browser
  const gmailLink =
    "https://mail.google.com/mail/?view=cm&fs=1&to=eliasinsights@proton.me&su=Free%20Financial%20Data%20Audit";

  // Calendly booking link for 30-minute data audit
  const calendlyLink =
    "https://calendly.com/eliasinsights-proton/30min";

  // WhatsApp chat link (direct)
  const whatsappLink =
    "https://wa.me/254700920641";

  const projects = [
    {
      title: "M-Prism",
      category: "flagship",
      tagline: "Personal Finance & Business Intelligence for Kenyans",
      description: "A browser-based financial intelligence tool that transforms raw M-Pesa statements into clean analytics.",
      tech: ["React", "TypeScript", "Local-First", "Privacy-Focused"],
      link: "https://m-prism.vercel.app/app",
      repo: null,
      icon: <TrendingUp size={24} className="text-green-500" />,
      image: "/mprism.png" 
    },
    {
      title: "Enterprise Manufacturing BI",
      category: "bi",
      tagline: "Revenue & Expense Intelligence (Production)",
      description: "Full-scale BI system for a manufacturing client. Automated cashflow visibility and management-ready sales dashboards.",
      tech: ["Power BI", "SQL", "Python", "ERP Data Modeling"],
      link: null,
      repo: null,
      icon: <Database size={24} className="text-purple-500" />,
      image: "/revenue_assessment.png"
    },
    {
      title: "Imara Insurance Analytics",
      category: "bi",
      tagline: "Executive Performance & Risk Monitor",
      description: "High-density executive dashboard tracking agent performance, retention rates, and commission structures.",
      tech: ["Power BI", "Advanced DAX", "Data Modeling", "Forecasting"],
      link: null,
      repo: "https://github.com/Elias-3817/imara-insurance-dashboard-analytics", 
      icon: <LayoutDashboard size={24} className="text-orange-500" />,
      image: "/Imara-insurance.png"
    },
    {
      title: "Live Weather BI Pipeline",
      category: "engineering",
      tagline: "Real-time API Integration",
      description: "Real-time BI dashboard consuming live weather APIs. Features interactive filtering and custom visualization design.",
      tech: ["Power BI", "REST APIs", "Power Query", "JSON"],
      link: null,
      repo: "https://github.com/Elias-3817/interactive-local-weather-dashboard",
      icon: <CloudSun size={24} className="text-sky-500" />,
      image: "/weatherdashboard.png"
    },
    {
      title: "Nexus Banking Intelligence",
      category: "engineering",
      tagline: "Fraud Detection Engine",
      description: "Live FinTech analytics engine detecting fraud anomalies. Optimized client-side processing of 10,000+ rows using streaming logic.",
      tech: ["TypeScript", "React", "Streaming ETL", "Anomaly Detection"],
      link: "https://banking-fraud-analytics-suite-gb5j.vercel.app",
      repo: "https://github.com/Elias-3817/banking-fraud-analytics-suite",
      icon: <ShieldAlert size={24} className="text-blue-500" />,
      image: "/nexusbanking.png"
    }
  ];

  const filteredProjects = projects.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'engineering') return p.category === 'engineering' || p.category === 'flagship';
    if (activeTab === 'bi') return p.category === 'bi' || p.category === 'flagship';
    return true;
  });

  return (
    <div className="portfolio-container">
      {/* HERO SECTION */}
      <header className="hero-section">
        <div className="profile-badge">BUSINESS INTELLIGENCE DEVELOPER</div>
        <h1>Elias Gichuru</h1>
        <p className="hero-sub">
          I build <span className="highlight">financial dashboards</span>, <span className="highlight">monitoring systems</span>, and <span className="highlight">decision tools</span> that help businesses
          see where money is leaking and where growth is hiding.
        </p>
        
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-val">3</span>
            <span className="stat-label">Core Outcomes: Stop Financial Leaks · Find Growth · Speed Up Decisions</span>
          </div>
          <div className="stat-item">
            <span className="stat-val">5+</span>
            <span className="stat-label">End-to-end BI & analytics systems shipped</span>
          </div>
        </div>

        <div className="cta-row">
          {/* Primary: universal mailto */}
          <a href={auditMail} className="btn-primary">
            <BarChart3 size={18} /> Request Free Data Audit
          </a>

          {/* Secondary: explicit Gmail compose */}
          <a href={gmailLink} target="_blank" rel="noreferrer" className="btn-secondary">
            <Mail size={18}/> Open in Gmail
          </a>

          {/* Calendly booking: 30-minute audit call */}
          <a href={calendlyLink} target="_blank" rel="noreferrer" className="btn-secondary">
            <Calendar size={18}/> Book 30-Minute Data Audit
          </a>

          {/* WhatsApp chat - UPDATED TEXT */}
          <div className="whatsapp-block" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn-secondary">
              <MessageCircle size={18}/> Let's connect on WhatsApp
            </a>
            
            <a href="https://www.linkedin.com/in/elias-gichuru-56a2a3250" target="_blank" rel="noreferrer" className="btn-secondary">
              <Linkedin size={18}/> LinkedIn
            </a>
            <a href="https://github.com/Elias-3817" target="_blank" rel="noreferrer" className="btn-secondary">
              <Github size={18}/> GitHub
            </a>
          </div>
        </div>
      </header>

      {/* VALUE SECTION */}
      <section className="value-section">
        <div className="section-header">
          <h2>What I Help Businesses Do</h2>
          <p>My work sits where finance, operations, and data meet. The goal is always the same: better decisions with less guesswork.</p>
        </div>
        <div className="value-grid">
          <div className="value-card">
            <h3>Stop Money Leaks</h3>
            <p>Build Power BI dashboards that make cashflow, revenue risk, and expense patterns visible in minutes, not days of Excel work.</p>
          </div>
          <div className="value-card">
            <h3>Turn Chaos Into Clarity</h3>
            <p>Transform raw M-Pesa, ERP, and banking data into clean models so owners and managers can actually trust their numbers.</p>
          </div>
          <div className="value-card">
            <h3>Speed Up Decisions</h3>
            <p>Automate recurring reports so leadership teams stop waiting for manual spreadsheets and start acting on live data.</p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">
        <div className="section-header">
          <h2>Services</h2>
          <p>Designed for SMEs, finance teams, and operators who want serious visibility into their numbers without hiring a full-time data team.</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <h3>Power BI Dashboards</h3>
            <p>End-to-end dashboards for sales, finance, or operations, built directly from your existing Excel, ERP, or database.</p>
            <ul>
              <li>Sales and revenue performance views</li>
              <li>Expense and margin visibility</li>
              <li>Executive summary pages for leadership</li>
            </ul>
            <p className="service-price">Typical range: KES 10,000 – 25,000</p>
          </div>
          <div className="service-card">
            <h3>ERP & SQL Reporting</h3>
            <p>Ad-hoc and recurring reports from ERP or SQL databases, modeled into clean, reliable datasets for BI tools.</p>
            <ul>
              <li>Data modeling for reporting</li>
              <li>SQL queries and views for BI</li>
              <li>Documentation for internal teams</li>
            </ul>
            <p className="service-price">Typical range: KES 30,000 – 80,000</p>
          </div>
          <div className="service-card">
            <h3>M-Pesa & Transaction Analytics</h3>
            <p>Analysis and dashboards built from raw M-Pesa statements and banking exports, using the same engine behind M-Prism.</p>
            <ul>
              <li>Income and expense categorization</li>
              <li>Profitability and cash runway views</li>
              <li>Owner-friendly visual summaries</li>
            </ul>
            <p className="service-price">Typical range: KES 5,000 – 15,000</p>
          </div>
        </div>
        <div className="services-cta">
          {/* Primary: universal mailto */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0' }}>
            <a href={auditMail} className="btn-primary">
              <BarChart3 size={18} /> Start With a Free Data Audit
            </a>
          </div>
          <p className="services-note" style={{ textAlign: 'center', fontStyle: 'italic', opacity: 0.7 }}>
            Work includes production BI systems in manufacturing, finance, and insurance contexts, with a focus on African markets.
          </p>
        </div>
      </section>

      {/* SKILLS TICKER */}
      <section className="skills-ticker">
        <div className="skill-tag">Power BI</div>
        <div className="skill-tag">DAX</div>
        <div className="skill-tag">Excel</div>
        <div className="skill-tag">PostgreSQL</div>
        <div className="skill-tag">SQL</div>
        <div className="skill-tag">Python</div>
        <div className="skill-tag">Power Query</div>
        <div className="skill-tag">Machine Learning (XGBoost)</div>
        <div className="skill-tag">TypeScript</div>
        <div className="skill-tag">React</div>
      </section>

      {/* PROJECTS SECTION */}
      <main className="projects-section">
        <div className="section-header">
          <h2>Selected Work</h2>
          <div className="tabs">
            <button 
              className={activeTab === 'all' ? 'active' : ''} 
              onClick={() => setActiveTab('all')}
            >
              All
            </button>
            <button 
              className={activeTab === 'engineering' ? 'active' : ''} 
              onClick={() => setActiveTab('engineering')}
            >
              Engineering
            </button>
            <button 
              className={activeTab === 'bi' ? 'active' : ''} 
              onClick={() => setActiveTab('bi')}
            >
              BI & Analytics
            </button>
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card">
              {project.image && (
                <div className="card-image-container">
                  <img src={project.image} alt={project.title} />
                </div>
              )}
              
              <div className="card-header">
                {project.icon}
                <div className="card-links">
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer" title="Code">
                      <Github size={18}/>
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" title="Live Demo">
                      <ExternalLink size={18}/>
                    </a>
                  )}
                </div>
              </div>
              
              <h3>{project.title}</h3>
              <div className="tagline">{project.tagline}</div>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map(t => <span key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer>
        <p>© 2025 Elias Gichuru. Built with React & TypeScript.</p>
        <div className="footer-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
          <a href="mailto:eliasinsights@proton.me" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>eliasinsights@proton.me</a>
          {/* Clickable phone number visible in footer */}
          <a href={whatsappLink} style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
            WhatsApp: +254 700 920 641
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;