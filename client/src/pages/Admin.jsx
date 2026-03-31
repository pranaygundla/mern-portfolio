import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import axios from 'axios';
import './Admin.css';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('projects');
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    technologies: '',
    githubLink: '',
    liveLink: '',
    category: '',
    featured: false
  });
  const [newSkill, setNewSkill] = useState({
    name: '',
    level: 50,
    category: 'frontend'
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    await fetchProjects();
    await fetchSkills();
    await fetchMessages();
  };

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/projects', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(res.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const fetchSkills = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/skills', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSkills(res.data);
    } catch (error) {
      console.error('Error fetching skills:', error);
    }
  };

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/contact', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', credentials);
      localStorage.setItem('token', res.data.token);
      setIsLoggedIn(true);
      fetchData();
    } catch (error) {
      alert('Login failed. Check your credentials.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const projectData = {
        ...newProject,
        technologies: newProject.technologies.split(',').map(t => t.trim())
      };
      await axios.post('http://localhost:5000/api/projects', projectData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewProject({
        title: '',
        description: '',
        technologies: '',
        githubLink: '',
        liveLink: '',
        category: '',
        featured: false
      });
      fetchProjects();
      alert('Project added successfully!');
    } catch (error) {
      console.error('Error adding project:', error);
      alert('Failed to add project');
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/skills', newSkill, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewSkill({ name: '', level: 50, category: 'frontend' });
      fetchSkills();
      alert('Skill added successfully!');
    } catch (error) {
      console.error('Error adding skill:', error);
      alert('Failed to add skill');
    }
  };

  const handleDeleteProject = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/projects/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchProjects();
        alert('Project deleted successfully!');
      } catch (error) {
        console.error('Error deleting project:', error);
        alert('Failed to delete project');
      }
    }
  };

  const handleDeleteSkill = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/skills/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchSkills();
        alert('Skill deleted successfully!');
      } catch (error) {
        console.error('Error deleting skill:', error);
        alert('Failed to delete skill');
      }
    }
  };

  if (!isLoggedIn) {
    return (
      <>
        <Helmet>
          <title>Admin Login | Portfolio Admin</title>
        </Helmet>
        <div className="admin-login">
          <div className="login-container">
            <h2>Admin Login</h2>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required
              />
              <button type="submit">Login</button>
            </form>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Admin Panel | Manage Portfolio</title>
      </Helmet>
      
      <div className="admin-panel">
        <div className="admin-header">
          <h1>Admin Panel</h1>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
        
        <div className="admin-tabs">
          <button onClick={() => setActiveTab('projects')} className={activeTab === 'projects' ? 'active' : ''}>
            Projects
          </button>
          <button onClick={() => setActiveTab('skills')} className={activeTab === 'skills' ? 'active' : ''}>
            Skills
          </button>
          <button onClick={() => setActiveTab('messages')} className={activeTab === 'messages' ? 'active' : ''}>
            Messages ({messages.length})
          </button>
        </div>
        
        <div className="admin-content">
          {activeTab === 'projects' && (
            <div className="projects-management">
              <h2>Add New Project</h2>
              <form onSubmit={handleAddProject} className="admin-form">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Description"
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Technologies (comma-separated)"
                  value={newProject.technologies}
                  onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="GitHub Link"
                  value={newProject.githubLink}
                  onChange={(e) => setNewProject({ ...newProject, githubLink: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Live Demo Link"
                  value={newProject.liveLink}
                  onChange={(e) => setNewProject({ ...newProject, liveLink: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newProject.category}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                />
                <label>
                  <input
                    type="checkbox"
                    checked={newProject.featured}
                    onChange={(e) => setNewProject({ ...newProject, featured: e.target.checked })}
                  />
                  Featured Project
                </label>
                <button type="submit">Add Project</button>
              </form>
              
              <h2>Existing Projects</h2>
              <div className="items-list">
                {projects.map(project => (
                  <div key={project._id} className="list-item">
                    <div>
                      <strong>{project.title}</strong>
                      <p>{project.description}</p>
                    </div>
                    <button onClick={() => handleDeleteProject(project._id)} className="delete-btn">
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'skills' && (
            <div className="skills-management">
              <h2>Add New Skill</h2>
              <form onSubmit={handleAddSkill} className="admin-form">
                <input
                  type="text"
                  placeholder="Skill Name"
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                  required
                />
                <input
                  type="number"
                  placeholder="Level (1-100)"
                  value={newSkill.level}
                  onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value) })}
                  min="1"
                  max="100"
                  required
                />
                <select
                  value={newSkill.category}
                  onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                >
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="database">Database</option>
                  <option value="tools">Tools</option>
                </select>
                <button type="submit">Add Skill</button>
              </form>
              
              <h2>Existing Skills</h2>
              <div className="items-list">
                {skills.map(skill => (
                  <div key={skill._id} className="list-item">
                    <div>
                      <strong>{skill.name}</strong>
                      <p>Level: {skill.level}% - Category: {skill.category}</p>
                    </div>
                    <button onClick={() => handleDeleteSkill(skill._id)} className="delete-btn">
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'messages' && (
            <div className="messages-management">
              <h2>Contact Messages</h2>
              <div className="messages-list">
                {messages.map(message => (
                  <div key={message._id} className="message-item">
                    <h3>{message.name}</h3>
                    <p className="message-email">{message.email}</p>
                    <p className="message-text">{message.message}</p>
                    <small>{new Date(message.createdAt).toLocaleDateString()}</small>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Admin;