//דף לניהול מוצרים ומשתמשים
import Header from '../components/Header';
import { useState } from 'react';
import axios from 'axios';
import { Button } from 'primereact/button';
import ProductForm from '../components/ProductForm';
import RegisterForm from '../components/RegisterForm';
import UserForm from '../components/UserForm';

function HomePage() {
    const [showForm2, setShowForm2] = useState(false);

    return (
        <div>
            <Header />
            <h1></h1>
            <h1>!ברוכים הבאים לממשק הניהול</h1>
            <Button label="הוסף מנהל / משתמש" severity="warning" raised onClick={() => setShowForm2(true)} />
            <h1></h1>
            {showForm2 && <RegisterForm onClose={() => setShowForm2(false)} />}
            <UserForm />
        </div>
    );
}

export default HomePage;