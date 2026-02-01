import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

// Import images
import navbarLogo from '../images/Navigation-bar/navbar-logo.png';
import profileIcon from '../images/Navigation-bar/profile.png';
import cartIcon from '../images/Navigation-bar/cart.png';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const dropdownRef = useRef(null);

    const handleLogout = () => {
        sessionStorage.removeItem('isLoggedIn');
        setIsMenuOpen(false); // Close menu on logout
        navigate('/login');
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-left">
                    <span>Nosotros</span>
                    <span>Productos</span>
                </div>
                <div className="navbar-center">
                    <Link to="/home">
                        <img src={navbarLogo} alt="Logo" className="navbar-logo" />
                    </Link>
                </div>
                <div className="navbar-right" ref={dropdownRef}>
                    <img src={cartIcon} alt="Cart" className="navbar-icon" />
                    <img 
                        src={profileIcon} 
                        alt="Profile" 
                        className="navbar-icon" 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    />
                    {isMenuOpen && (
                        <div className="profile-dropdown">
                            <div className="dropdown-item">
                                Cuenta
                            </div>
                            <div className="dropdown-item">
                                Favoritos
                            </div>
                            <div className="dropdown-item" onClick={handleLogout}>
                                Logout
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;