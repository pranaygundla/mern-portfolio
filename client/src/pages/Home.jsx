import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchSkills();
    fetchProjects();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/skills');
      setSkills(res.data);
    } catch (error) {
      console.error('Error fetching skills:', error);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/projects/featured');
      setProjects(res.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  return (
    <>
      <Helmet>
        <title>Home | John Doe - Full Stack Developer</title>
        <meta name="description" content="Welcome to my portfolio website. I'm a passionate full stack developer creating amazing web applications." />
      </Helmet>
      
      <div className="home">
        <section className="hero">
          <div className="hero-content">
            <h1>Hi, I'm John Doe</h1>
            <h2>Full Stack Developer</h2>
            <p>Passionate about creating beautiful and functional web applications that solve real-world problems.</p>
            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
              <a href="mailto:john@example.com">
                <FaEnvelope />
              </a>
            </div>
            <Link to="/projects" className="cta-button">
              View My Work <FaArrowRight />
            </Link>
          </div>
        </section>

        <section className="skills-section">
          <h2>Skills & Technologies</h2>
          <div className="skills-grid">
            {skills.length > 0 ? skills.map(skill => (
              <div key={skill._id} className="skill-card">
                <h3>{skill.name}</h3>
                <div className="skill-bar">
                  <div 
                    className="skill-level" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
            )) : (
              <p>Loading skills...</p>
            )}
          </div>
        </section>

        <section className="featured-projects">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projects.length > 0 ? projects.map(project => (
              <div key={project._id} className="project-card">
                <img src={project.image || 'https://via.placeholder.com/300x200'} alt={project.title} />
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                  {project.technologies?.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            )) : (
              <p>Loading projects...</p>
            )}
          </div>
          <div className="view-all">
            <Link to="/projects" className="view-all-btn">View All Projects</Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;