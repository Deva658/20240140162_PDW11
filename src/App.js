import React from 'react';
import './App.css';

// --- KOMPONEN NAVBAR ---
const Navbar = () => (
  <nav className="navbar">
    <h1 className="logo">PDW<span>.</span></h1>
    <ul className="nav-links">
      <li><a href="#home">Home</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
);

// --- KOMPONEN HERO ---
const Hero = () => (
  <header id="home" className="hero">
    <div className="hero-content">
      <span className="badge-neon">Semester 4 IT Student</span>
      <h2>Hello, I'm <br/><span className="highlight">Deva Aditya Sayputra</span></h2>
      <p>A passionate Information Technology student exploring Web Development, System Automation, and Data Analytics.</p>
      <div className="hero-buttons">
        <a href="#projects" className="btn-primary">View My Work</a>
        <a href="#contact" className="btn-secondary">Let's Connect</a>
      </div>
    </div>
    <div className="hero-visual">
      <div className="glow-circle"></div>
      <div className="glow-circle-2"></div>
    </div>
  </header>
);

// --- KOMPONEN PROJECTS ---
const Projects = () => {
  // Array of Objects untuk dirender menggunakan fungsi map()
  const projectData = [
    { 
      id: 1, 
      title: 'Faculty Prediction App', 
      tech: 'Python • SQLite • Tkinter', 
      desc: 'A desktop application featuring CRUD logic to predict and place student faculty alignments based on input data.' 
    },
    { 
      id: 2, 
      title: 'Vector Physics in Super Mario', 
      tech: 'Game Analysis • Physics • Vectors', 
      desc: 'An academic analysis paper detailing the implementation of vector physics within classic platformer games.' 
    },
    { 
      id: 3, 
      title: 'Aura Perfumery UI', 
      tech: 'React • Vite • Tailwind CSS', 
      desc: 'A modern, luxury-themed landing page and product catalog featuring state management for a shopping cart.' 
    },
    { 
      id: 4, 
      title: 'Secure DB Reverse Engineering', 
      tech: 'Ghidra • Python • picoCTF', 
      desc: 'Extracted hidden flags from an ELF binary by decompiling and scripting a reverse-engineering solution.' 
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Featured <span>Projects</span></h2>
      <div className="project-grid">
        {projectData.map(proj => (
          <div key={proj.id} className="project-card">
            <h3>{proj.title}</h3>
            <span className="tech-badge">{proj.tech}</span>
            <p>{proj.desc}</p>
            <button className="card-btn">Explore &rarr;</button>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- KOMPONEN FOOTER ---
const Footer = () => (
  <footer id="contact" className="footer">
    <div className="footer-content">
      <h2>Looking for an Intern?</h2>
      <p>Currently open for internship opportunities to bring fresh perspectives and technical skills to your team.</p>
      <a href="mailto:contact@giga.com" className="btn-primary">Send me an Email</a>
    </div>
    <p className="copyright">© {new Date().getFullYear()} Deva Aditya Sayputra. Built with React.</p>
  </footer>
);

// --- KOMPONEN UTAMA (APP) ---
function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;