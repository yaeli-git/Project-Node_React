//טופס הרשמה

import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Button } from 'primereact/button';

export default function RegisterForm() {
    const [formData, setFormData] = useState({
        userName: "",
        password: "",
        name: "",
        email: "",
        phone: "",
        roles: "",

    });
    const user = JSON.parse(localStorage.getItem("user"));

    const [message, setMessage] = useState("")
    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleRegister = async (e) => {
        e.preventDefault()
        try {
            // הרשמה
            if (user?.roles?.includes("Admin"))
                await axios.post("http://localhost:5001/api/User", formData)

            else
                await axios.post("http://localhost:5001/api/Auth/register", formData)

            // התחברות אוטומטית
            if (user?.roles?.includes("User")) {
                const res = await axios.post("http://localhost:5001/api/Auth/login", {
                    userName: formData.userName,
                    password: formData.password,
                });

                            const token = res.data.accessToken;
            localStorage.setItem("token", token)

            const decodedUser = JSON.parse(atob(token.split('.')[1]))
            localStorage.setItem("user", JSON.stringify(decodedUser))
            setMessage("נרשמת והתחברת בהצלחה!")

            navigate("/HomePage");
            }



        } catch (err) {
            console.log("שגיאה בהרשמה:", err.response);
            setMessage(err.response?.data?.message || "שגיאה בהרשמה");
        }
    };

    return (
        <form className='formAddUser' onSubmit={handleRegister}>
            <h2>הרשמה</h2>

            <input className='elementInForm'
                type="text"
                name="userName"
                placeholder="שם משתמש"
                value={formData.userName}
                onChange={handleChange}
                required
            />

            <input className='elementInForm'
                type="password"
                name="password"
                placeholder="סיסמה"
                value={formData.password}
                onChange={handleChange}
                required
            />

            <input className='elementInForm'
                type="text"
                name="name"
                placeholder="שם מלא"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <input className='elementInForm'
                type="email"
                name="email"
                placeholder="אימייל"
                value={formData.email}
                onChange={handleChange}
                required
            />

            <input className='elementInForm'
                type="text"
                name="phone"
                placeholder="טלפון"
                value={formData.phone}
                onChange={handleChange}
                required
            />
            {user?.roles?.includes("Admin") && (
                <>
                    <input className='elementInForm'
                        type="text"
                        name="roles"
                        placeholder="User / Admin"
                        value={formData.roles}
                        onChange={handleChange}
                        required
                    />

                </>
            )}

            <Button label="הרשם" severity="warning" raised />
            {message && <p>{message}</p>}
        </form>

    );
}
