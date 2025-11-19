import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import "./Register.css";
import logo from '../assets/kafaebara.png';

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "" 
    });

    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/user/register', form);
            localStorage.setItem('user', JSON.stringify(data));
            navigate('/products');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="register">
        <div className="container mt-5 shadow-sm rounded border p-5 bg-gradient" style={{ maxWidth: '400px' }}>
            <img src={logo} alt="Kafaebara Logo" className="mx-auto d-block" style={{ width: '100px' }} />
            <h2 className="text-center mb-4 mt-3" style={{fontWeight: '900', fontFamily: 'unbounded, sans serif'}}>Register</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Juan Dela Cruz"
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="juandelacruz@gmail.com"
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit" className="btn w-100 text-white" style={{backgroundColor: '#01311F'}}>Register</button>
            </form>
            <p className="text-center mt-3">Already have an account? <a href="/login">Login here</a></p>
        </div>
        </div>
    );
}   