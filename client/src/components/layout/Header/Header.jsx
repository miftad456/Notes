import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import Button from '../../common/Button/Button';
import './Header.scss';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="app-header">
            <div className="header-content">
                <Link to="/" className="logo">NoteApp</Link>
                <nav>
                    {user ? (
                        <div className="user-nav">
                            <span className="welcome-text">Welcome, {user.username}</span>
                            <Button onClick={handleLogout} variant="secondary">Logout</Button>
                        </div>
                    ) : (
                        <div className="auth-nav">
                            <Link to="/login"><Button variant="secondary">Login</Button></Link>
                            <Link to="/register"><Button variant="primary">Register</Button></Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
