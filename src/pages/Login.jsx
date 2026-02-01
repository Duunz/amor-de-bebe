import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import LoginImage from '../images/Login-image.png';
import logoAdb from '../images/logo-amor-de-bebé.png';
import '../styles/Auth.css';

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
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
        const storedUser = localStorage.getItem('user');

        if (storedUser) {
            const user = JSON.parse(storedUser);
            if (formData.email === user.email && formData.password === user.password) {
                sessionStorage.setItem('isLoggedIn', 'true');
                navigate('/home');
            } else {
                alert('Invalid email or password.');
            }
        } else {
            alert('No registered user found. Please register first.');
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
                    <h1>Welcome back!</h1>
                    <p className="form-subtitle">Please enter your details</p>
                    <form className="register-form" onSubmit={handleSubmit}>
                        <div className='form-group'>
                            <label htmlFor="email"></label>
                            <input type="email" id='email' placeholder="Email address" value={formData.email} onChange={handleChange} />
                        </div>
                        <div className='form-group'>
                            <label htmlFor="password"></label>
                            <input type="password" id='password' placeholder="Password" value={formData.password} onChange={handleChange} />
                        </div>
                        <button type="submit" className="signin-button">Login</button>
                    </form>
                    <div className="redirect-link">
                        Don't have an account? <Link to="/register">Register</Link>
                    </div>
                </div>
            </div>
            <div className="image-container">
                <img
                    className="register-image"
                    src={LoginImage}
                    alt="Login" />
            </div>
        </div>
    );
}

export default Login;