
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage('');

            const response = await fetch(
                'http://localhost:3000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({ email, password })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || 'Login failed');
            }

            localStorage.setItem('token', response.data.jwttoken);
            setMessage('Login successful!');

            navigate('/tasks');

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-6">

            <h1 className="text-3xl font-bold mb-6">
                Login
            </h1>

            <form
                onSubmit={handleLogin}
                className="flex flex-col gap-4 w-80"
            >
                <label>Email</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-3 rounded"
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-3 rounded"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white p-3 rounded"
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                {message && (
                    <p className="text-center text-blue-600">
                        {message}
                    </p>
                )}

                <p className="text-center">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="text-blue-600"
                    >
                        Register
                    </Link>
                </p>

            </form>
        </div>
    );
};

export default Login;
