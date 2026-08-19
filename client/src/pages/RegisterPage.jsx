// דף הרשמה למשתמשים חדשים
import React from 'react';
import Header from '../components/Header'; 
import RegisterForm from "../components/RegisterForm";
import { useNavigate } from 'react-router-dom'
import { Button } from 'primereact/button';

function RegisterPage() {
    const navigate1 = useNavigate();
    const handleLoginClick = () => {
        navigate1('/LoginPage')
    }
    return (
        <div>
            <Header />
            <RegisterForm />
            <h3>?משתמש קיים</h3>
            <Button label="התחברות" severity="warning" raised onClick={handleLoginClick}/>
        </div>
    );
}

export default RegisterPage;