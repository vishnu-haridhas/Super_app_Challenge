import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Registration.css';
import bgImage from '../../assets/registration_bg.png';

const Registration = (props) => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    mobile: '',
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Field is required';
    if (!formData.username.trim()) newErrors.username = 'Field is required';
    if (!formData.email.trim()) newErrors.email = 'Field is required';
    if (!formData.mobile.trim()) newErrors.mobile = 'Field is required';
    if (!formData.agree) newErrors.agree = 'Check this box if you want to proceed';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem('userData', JSON.stringify(formData));
      if (props.onRegister) props.onRegister();
      navigate('/categories');
    }
  };

  return (
    <div className="registration-container">
      <div className="registration-left">
        <img src={bgImage} alt="Background" className="bg-image" />
        <div className="left-content">
          <h1>Discover new things on SuperApp</h1>
        </div>
      </div>
      <div className="registration-right">
        <div className="form-container">
          <h2 className="app-title">Super App</h2>
          <p className="subtitle">Create your new account</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error-input' : ''}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className={errors.username ? 'error-input' : ''}
              />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error-input' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile"
                value={formData.mobile}
                onChange={handleChange}
                className={errors.mobile ? 'error-input' : ''}
              />
              {errors.mobile && <span className="error-text">{errors.mobile}</span>}
            </div>

            <div className="checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                />
                Share my registration data with Superapp
              </label>
              {errors.agree && <span className="error-text">{errors.agree}</span>}
            </div>

            <button type="submit" className="signup-btn">SIGN UP</button>
          </form>

          <p className="footer-text">
            By clicking on Sign up. you agree to Superapp <span>Terms and Conditions of Use</span>
          </p>
          <p className="footer-text">
            To learn more about how Superapp collects, uses, shares and protects your personal data please head Superapp <span>Privacy Policy</span>
          </p>
          <p className="signin-link">
            Already have an account? <span onClick={() => alert('Sign in logic would go here. For now, please use the Sign Up form.')}>Sign In</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;
