import { ArrowDown, ArrowUpRight, Code2, GraduationCap, Layers3 } from 'lucide-react';

const skills = [
  { name: 'Frontend', items: 'HTML, CSS, JavaScript, React, Vite' },
  { name: 'Backend', items: 'Node.js, REST API, PHP (basic)' },
  { name: 'Database', items: 'MySQL, Oracle, Firebase' },
  { name: 'Mobile', items: 'Flutter, Firebase' },
];
const projects = [
  { number: '01', type: 'CAPSTONE PROJECT · WEB SYSTEM', title: 'KANJAH Tech', description: 'A web-based barangay administration system concept for organizing resident records, document requests, transactions, and digital services for Barangay Abongan, Taytay, Palawan.', tags: ['React', 'Node.js', 'Database'], icon: Layers3 },
  { number: '02', type: 'PERSONAL PROJECT · WEB DEVELOPMENT', title: 'Tala AI', description: 'A project exploring AI-powered tools and a clean, accessible web interface.', tags: ['React', 'Vite', 'UI Design'], icon: Code2 },
];
function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
export default function App() {
  const year = new Date().getFullYear();
  return <main>
    <header className="topbar">
      <a className="wordmark" href="#home">HMO<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="availability"><span/> OPEN TO OPPORTUNITIES</div>
        <p className="hello">Hello, I'm</p>
        <h1>Henry M.<br/><span>Obrique.</span></h1>
        <h2>IT Student <i>·</i> Aspiring Developer</h2>
        <p className="hero-description">I’m a Bachelor of Science in Information Technology student interested in building useful web and software solutions. I enjoy learning how technology can solve real-world problems.</p>
        <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button-text" href="#about">More about me <ArrowDown size={16}/></a></div>
      </div>
      <div className="hero-art" aria-label="Decorative initials H O"><div className="art-grid"/><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="monogram">H<span>O</span></div><div className="art-caption"><span>BASED IN</span><strong>PALAWAN, PH</strong></div><div className="art-index">PORTFOLIO / {year}</div></div>
      <div className="scroll-note"><span/> SCROLL TO DISCOVER</div>
    </section>
    <section className="about section-wrap" id="about">
      <SectionTitle eyebrow="01 / ABOUT ME" title="A little about me."/>
      <div className="about-grid">
        <p className="about-lead">Curious by nature.<br/><span>Driven to keep building.</span></p>
        <div className="about-body">
          <p>I’m a 4th-year BSIT student at Palawan State University – Taytay Campus. I have basic knowledge of software and system development, including frontend and backend concepts.</p>
          <p>I’m continuously improving my skills through coursework, personal projects, and hands-on practice. My goal is to grow as a developer and create technology that makes everyday work simpler.</p>
          <div className="education"><GraduationCap size={21}/><div><strong>Palawan State University – Taytay Campus</strong><span>Bachelor of Science in Information Technology · 4th Year</span></div></div>
        </div>
      </div>
    </section>
    <section className="skills section-wrap" id="skills">
      <SectionTitle eyebrow="02 / WHAT I WORK WITH" title="Skills & technologies." text="Tools and technologies I have explored through my studies and projects."/>
      <div className="skill-grid">{skills.map((skill,index)=><article className="skill-card" key={skill.name}><span className="skill-number">0{index+1}</span><h3>{skill.name}</h3><p>{skill.items}</p></article>)}</div>
    </section>
    <section className="projects section-wrap" id="projects">
      <SectionTitle eyebrow="03 / SELECTED WORK" title="Projects in progress." text="A look at the systems and ideas I have been working on."/>
      <div className="project-list">{projects.map(project=>{const Icon=project.icon;return <article className="project-card" key={project.number}><div className="project-top"><span>{project.number} / {project.type}</span><Icon size={23}/></div><div className="project-content"><div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><span className="project-arrow"><ArrowUpRight size={23}/></span></div></article>;})}</div>
    </section>
    <section className="contact section-wrap" id="contact"><div className="contact-inner">
      <SectionTitle eyebrow="04 / GET IN TOUCH" title="Let's build something useful." text="I'm open to learning opportunities, collaboration, and conversations about technology."/>
      <p className="contact-note">Contact details can be added here.</p>
    </div></section>
    <footer className="footer section-wrap"><a className="wordmark" href="#home">HMO<span>.</span></a><span>© {year} Henry M. Obrique. All rights reserved.</span><a href="#home">Back to top ↑</a></footer>
  </main>;
}
