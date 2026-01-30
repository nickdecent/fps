import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { login, register, googleLogin } from '../api/client';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Layout } from '../components/layout/Layout';
import { Header } from '../components/Header';

export const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSuccess = async (credentialResponse) => {
        try {
            await googleLogin(credentialResponse.credential);
            navigate('/');
        } catch (err) {
            setError('Google Login Failed');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            if (isLogin) {
                await login(email, password);
                navigate('/');
            } else {
                await register(email, password);
                setIsLogin(true);
                alert('Registration successful! Please login.');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'An error occurred');
        }
    };

    return (
        <Layout>
            <Header />
            <div className="flex items-center justify-center min-h-[60vh]">
                <Card className="w-full max-w-md p-8 border-slate-800 bg-[#0b1121]/90">
                    <h2 className="text-2xl font-bold text-white mb-6 text-center">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h2>

                    <div className="flex flex-col gap-4 justify-center mb-6">
                        <div className="flex justify-center">
                            <GoogleLogin
                                onSuccess={handleSuccess}
                                onError={() => setError('Google Login Failed')}
                                theme="filled_black"
                                shape="pill"
                            />
                        </div>

                        {/* DEV BYPASS BUTTON - High Visibility */}
                        <div className="flex justify-center">
                            <Button
                                variant="secondary"
                                onClick={() => handleSuccess({ credential: 'DEV_TOKEN_BYPASS' })}
                                className="w-full max-w-[250px] bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border-yellow-500/50"
                            >
                                ⚡ Dev Mode Login (Skip Google)
                            </Button>
                        </div>
                    </div>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-700"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-[#0b1121] text-slate-500">Or continue with email</span>
                        </div>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 rounded bg-red-500/20 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>

                        <Button className="w-full" type="submit">
                            {isLogin ? 'Login' : 'Register'}
                        </Button>
                    </form>

                    <div className="mt-4 text-center">
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-sm text-slate-400 hover:text-cyan-400 underline"
                        >
                            {isLogin ? 'Need an account? Register' : 'Have an account? Login'}
                        </button>
                    </div>
                </Card>
            </div>
        </Layout>
    );
};
