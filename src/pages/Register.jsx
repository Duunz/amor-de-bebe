import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import RegisterImage from '../images/Register-image.png';
import logoAdb from '../images/logo-amor-de-bebé.png';
import '../styles/Auth.css';

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        lastname: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [id]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation
        if (formData.name && formData.email && formData.password) {
            const user = {
                name: formData.name,
                lastname: formData.lastname,
                email: formData.email,
                password: formData.password // In a real app, NEVER store plain text passwords
            };
            localStorage.setItem('user', JSON.stringify(user));
            alert('Registration successful! Please log in.');
            navigate('/login');
        } else {
            alert('Please fill out all required fields.');
        }
    };

    return (
        <div className="register-page">
            <div className="form-container">
                <img
                    className='logo-image'
                    src={logoAdb}
                    alt="Logo Amor de bebé" />
                <div className="form-content">
                    <h1>Let's get you started!</h1>
                    <p className="form-subtitle">Please fill in your details</p>
                    <form className="register-form" onSubmit={handleSubmit}>
                        <div className='form-group'>
                            <label htmlFor="name"></label>
                            <input type="text" placeholder="Name" id='name' value={formData.name} onChange={handleChange} />
                        </div>
                        <div className='form-group'>
                            <label htmlFor="lastname"></label>
                            <input type="text" placeholder='Last name' id='lastname' value={formData.lastname} onChange={handleChange} />
                        </div>
                        <div className='form-group'>
                            <label htmlFor="email"></label>
                            <input type="email" id='email' placeholder="Email address" value={formData.email} onChange={handleChange} />
                        </div>
                        <div className='form-group'>
                            <label htmlFor="password"></label>
                            <input type="password" id='password' placeholder="Password" value={formData.password} onChange={handleChange} />
                        </div>
                        <button type="submit" className="signin-button">sign in</button>
                    </form>
                    <div className="redirect-link">
                        Already have an account? <Link to="/login">Login</Link>
                    </div>
                </div>
            </div>
            <div className="image-container">
                <img
                    className="register-image"
                    src={RegisterImage}
                    alt="Register" />
            </div>
        </div>
    );
}

export default Register;