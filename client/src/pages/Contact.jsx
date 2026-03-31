import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaUser, FaEnvelope, FaComment, FaPaperPlane } from 'react-icons/fa';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setError('Failed to send message. Please try again.');
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Me | Get in Touch</title>
        <meta name="description" content="Get in touch with me for collaborations, opportunities, or just to say hello!" />
      </Helmet>
      
      <div className="contact-page">
        <div className="contact-container">
          <div className="contact-info">
            <h1>Let's Connect</h1>
            <p>I'm always interested in hearing about new opportunities, collaborations, or just having a chat about technology.</p>
            
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <h3>Email</h3>
                <p>john.doe@example.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <FaComment className="info-icon" />
              <div>
                <h3>Social Media</h3>
                <p>Connect with me on LinkedIn, GitHub, and Twitter</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <h2>Send me a message</h2>
            {submitted && (
              <div className="success-message">
                Message sent successfully! I'll get back to you soon.
              </div>
            )}
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <FaUser className="form-icon" />
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <FaEnvelope className="form-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <FaComment className="form-icon" />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" disabled={loading} className="submit-btn">
                {loading ? 'Sending...' : 'Send Message'}
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;