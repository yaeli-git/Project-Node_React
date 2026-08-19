//טופס התחברות
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Button } from 'primereact/button';

export default function LoginForm() {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    const navigate = useNavigate()

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post("http://localhost:5001/api/Auth/login", {
                userName,
                password,
            })
            const token = res.data.accessToken
            localStorage.setItem("token", token)
            const decodedUser = JSON.parse(atob(token.split('.')[1]))
            localStorage.setItem("user", JSON.stringify(decodedUser))


            setMessage("התחברת בהצלחה! 🔐")
            navigate("/HomePage")
        } catch (err) {
            console.log("שגיאה בהתחברות:", err.response);
            setMessage(err.response?.data?.message || "שגיאה בהתחברות")
        }

    }
    return (
        <form className='formConectUser' onSubmit={handleLogin}>
            <h2>התחברות</h2>

            <input className='elementInForm'
                type="text"
                placeholder="שם משתמש"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
            />

            <input className='elementInForm'
                type="password"
                placeholder="סיסמה"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <Button label="התחבר" severity="warning" raised />
            {message && <p>{message}</p>}
        </form>
    );
}