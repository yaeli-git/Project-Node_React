//דף התחברות למשתמשים קיימים
import React from 'react';
import Header from '../components/Header';
import LoginForm from "../components/LoginForm";
import { useNavigate } from "react-router-dom"
import { Button } from 'primereact/button';

function LoginPage() {
    const navigate1 = useNavigate();
    const handleLoginClick = () => {
        navigate1('/RegisterPage')
    }
    return (
        <div>
            <Header />
            <LoginForm />
            <h3>?משתמש חדש</h3>
            <Button label="הרשמה" severity="warning" raised onClick={handleLoginClick} />
        </div>
    );
}

export default LoginPage;