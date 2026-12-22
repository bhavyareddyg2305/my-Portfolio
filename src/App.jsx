import React from "react";
import "./App.css";

function App() {
  return (
    <div className="portfolio">

      <nav className="navbar">
        <h2 className="logo">Portfolio.</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="home">
        <div className="home-content">
          <h3>Hello, I'm</h3>
          <h1>Bhavya Sri,</h1>
          <h2>Student at Sreenidhi University</h2>

          <p>
            I am a passionate student interested in
            programming, web development and technology.
            Welcome to my personal portfolio!
          </p>

<div style={{
  display: "flex",
  justifyContent: "center",
  gap: "15px",
  marginTop: "25px",
  flexWrap: "wrap"
}}>
  <a
    href="https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      background: "#0A66C2",
      color: "white",
      padding: "12px 25px",
      borderRadius: "8px",
      textDecoration: "none",
      fontWeight: "bold"
    }}
  >
    LinkedIn
  </a>

  <a
    href="https://github.com/bhavyareddyg2305"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      background: "#24292e",
      color: "white",
      padding: "12px 25px",
      borderRadius: "8px",
      textDecoration: "none",
      fontWeight: "bold"
    }}
  >
    GitHub
  </a>
</div>

          <a href="#projects" className="btn">
            Explore My Work
          </a>
        </div>

        <div className="profile">
          <div className="profile-circle">
            <span>👨‍💻</span>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <h2 className="heading">About <span>Me</span></h2>

        <p>
          I am a college student who enjoys learning new
          technologies and developing creative applications.
          I have an interest in programming and problem solving.
          My goal is to improve my technical skills and
          become a successful software developer.
        </p>
        <p>Aspiring AIML Engineer | Passionate Learner</p>
      </section>

      {/* Education Section */}
      <section id="education" className="education">
        <h2 className="heading">My <span>Education</span></h2>

        <div className="card-container">
          <div className="card">
            <h3>Graduation</h3>
            <p>Bachelor's Degree</p>
            <p>Computer Science</p>
            <p>Currently Pursuing</p>
          </div>

          <div className="card">
            <h3>Intermediate</h3>
            <p>Higher Secondary Education</p>
            <p>Completed</p>
          </div>

          <div className="card">
            <h3>Schooling</h3>
            <p>Secondary Education</p>
            <p>Completed</p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2 className="heading">My <span>Skills</span></h2>

        <div className="skills-container">
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div className="skill">JavaScript</div>
          <div className="skill">React</div>
          <div className="skill">Python</div>
          <div className="skill">Java</div>
        </div>
      </section>

      
{/* Projects Section */}
<section id="projects" className="projects">
  <h2 className="heading">My <span>Projects</span></h2>

  <div className="card-container">

    <div className="card project-card">
      <h3>AI Text Summarizer</h3>
      <p>
        An application that summarizes lengthy text
        and documents into short and meaningful content.
      </p>
      <span>Python | Flask | AI</span>
    </div>

    <div className="card project-card">
      <h3>Blood Donor Finder</h3>
      <p>
        A web application that helps people find
        blood donors based on blood group and location.
      </p>
      <span>React.js | JavaScript</span>
      <p>In Development</p>
    </div>

    <div className="card project-card">
      <h3>Personal Portfolio</h3>
      <p>
        A personal website showcasing my education,
        technical skills and projects.
      </p>
      <span>React.js | JavaScript</span>
      <p>In Development</p>
    

          </div>

        </div>
      </section>

      <section id="contact" className="contact">
        <h2 className="heading">Contact <span>Me</span></h2>

        <p>Email: bhavyareddyg2305@gmail.com</p>
      </section>

      <footer>
        <p>© 2026 | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;