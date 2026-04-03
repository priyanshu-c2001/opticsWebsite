'use client';

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LoginRegister = () => {
    const [activeView, setActiveView] = useState('login');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState('No Password');
    const [passwordStrengthColor, setPasswordStrengthColor] = useState('text-gray-400');
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        confirmPassword: '',
    });

    useEffect(() => {
        setTimeout(() => setIsLoaded(true), 100);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === 'password') {
            if (value.length === 0) {
                setPasswordStrength('No Password');
                setPasswordStrengthColor('text-gray-400');
            } else if (value.length < 4) {
                setPasswordStrength('Weak');
                setPasswordStrengthColor('text-red-600');
            } else if (value.length < 8) {
                setPasswordStrength('Medium');
                setPasswordStrengthColor('text-yellow-600');
            } else {
                setPasswordStrength('Strong');
                setPasswordStrengthColor('text-green-600');
            }
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    const switchView = (view) => {
        setActiveView(view);
        setShowPassword(false);
        setShowConfirmPassword(false);
        setFormData({ email: '', password: '', firstName: '', lastName: '', confirmPassword: '' });
        setPasswordStrength('No Password');
        setPasswordStrengthColor('text-gray-400');
    };

    const sidebarLinks = [
        { label: 'LOGIN / REGISTER', href: '/login', active: true },
        { label: 'MY ORDERS', href: '/orders' },
        { label: 'MY RETURNS', href: '/returns' },
        { label: 'CHECK GIFT CARD BALANCE', href: '/gift-card' },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Top accent bar */}
            <div className="h-1 bg-gradient-to-r from-red-700 via-red-600 to-red-500" />

            {/* Main Content */}
            <div className={`max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-16 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                    {/* Left — Form Area */}
                    <div className="flex-1 max-w-xl">

                        {/* LOGIN VIEW */}
                        <div className={`transition-all duration-500 ${activeView === 'login' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 hidden'}`}>
                            <h1
                                className="text-2xl font-bold text-gray-900 uppercase tracking-wider mb-1"
                                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                            >
                                LOGIN
                            </h1>
                            <div className="w-full h-px bg-gray-300 mb-4" />
                            <p className="text-sm text-gray-500 mb-10">Log in with your account details.</p>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Email */}
                                <div className="group">
                                    <label className="block text-sm text-gray-700 mb-2 font-normal">E-mail address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-gray-900 text-sm outline-none focus:border-gray-900 transition-all duration-300 placeholder-transparent"
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div className="group">
                                    <label className="block text-sm text-gray-700 mb-2 font-normal">Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 pr-16 text-gray-900 text-sm outline-none focus:border-gray-900 transition-all duration-300"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-0 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-900 font-normal transition-colors duration-200 select-none"
                                        >
                                            {showPassword ? 'Hide' : 'Show'}
                                        </button>
                                    </div>
                                </div>

                                {/* Terms checkbox */}
                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        id="terms-login"
                                        className="mt-1 w-4 h-4 border-gray-300 rounded-sm text-gray-900 focus:ring-gray-900 cursor-pointer"
                                    />
                                    <label htmlFor="terms-login" className="text-sm text-gray-700 cursor-pointer leading-relaxed">
                                        I have read and understood the{' '}
                                        <Link to="/terms" className="text-gray-900 underline font-semibold hover:text-red-700 transition-colors duration-200">
                                            Terms of Use
                                        </Link>.
                                    </label>
                                </div>

                                {/* Forgot Password */}
                                <div className="text-center">
                                    <Link
                                        to="/forgot-password"
                                        className="text-sm text-gray-500 hover:text-gray-900 underline transition-colors duration-200"
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>

                                {/* Login Button */}
                                <div className="text-center">
                                    <button
                                        type="submit"
                                        className="bg-gray-900 text-white text-xs font-bold uppercase tracking-[0.2em] px-10 py-3 hover:bg-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
                                    >
                                        LOG IN
                                    </button>
                                </div>

                                {/* Divider */}
                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200" />
                                    </div>
                                    <div className="relative flex justify-center">
                                        <span className="bg-white px-4 text-xs text-gray-400 uppercase tracking-wider">or</span>
                                    </div>
                                </div>

                                {/* Google Login */}
                                <div className="text-center">
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-3 border border-gray-300 rounded px-8 py-3 text-sm text-gray-700 font-medium hover:border-gray-900 hover:shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95 bg-white"
                                    >
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                        </svg>
                                        Sign in with Google
                                    </button>
                                </div>

                                {/* Bottom link */}
                                <p className="text-sm text-gray-600 mt-8">
                                    <span className="text-red-700 font-semibold hover:underline cursor-pointer transition-all duration-200" onClick={() => switchView('register')}>
                                        Not a member?
                                    </span>
                                    {' '}
                                    <button
                                        type="button"
                                        onClick={() => switchView('register')}
                                        className="text-gray-900 font-bold uppercase tracking-wider text-sm hover:text-red-700 transition-colors duration-200"
                                    >
                                        CREATE AN ACCOUNT
                                    </button>
                                </p>
                            </form>
                        </div>

                        {/* REGISTER VIEW */}
                        <div className={`transition-all duration-500 ${activeView === 'register' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 hidden'}`}>
                            <h1
                                className="text-2xl font-bold text-gray-900 tracking-wider mb-1"
                                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                            >
                                Create Account
                            </h1>
                            <div className="w-full h-px bg-gray-300 mb-8" />

                            <form onSubmit={handleSubmit} className="space-y-7">
                                {/* First Name */}
                                <div className="group">
                                    <label className="block text-sm text-gray-700 mb-2 font-normal">
                                        First Name <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-gray-900 text-sm outline-none focus:border-gray-900 transition-all duration-300"
                                        required
                                    />
                                </div>

                                {/* Last Name */}
                                <div className="group">
                                    <label className="block text-sm text-gray-700 mb-2 font-normal">
                                        Last Name <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-gray-900 text-sm outline-none focus:border-gray-900 transition-all duration-300"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div className="group">
                                    <label className="block text-sm font-normal mb-2">
                                        <span className="text-red-700">Email</span> <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-gray-900 text-sm outline-none focus:border-gray-900 transition-all duration-300"
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div className="group">
                                    <label className="block text-sm mb-2 font-normal">
                                        <span className="text-red-700">Password</span> <span className="text-red-600">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 pr-16 text-gray-900 text-sm outline-none focus:border-gray-900 transition-all duration-300"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-0 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-900 font-normal transition-colors duration-200"
                                        >
                                            {showPassword ? 'Hide' : 'Show'}
                                        </button>
                                    </div>
                                    <div className="mt-2 flex items-center gap-2">
                                        <span className="text-xs text-gray-500">Password Strength:</span>
                                        <span className={`text-xs font-bold ${passwordStrengthColor} transition-colors duration-300`}>
                                            {passwordStrength}
                                        </span>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="group">
                                    <label className="block text-sm text-gray-700 mb-2 font-normal">
                                        Confirm Password <span className="text-red-600">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                            className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 pr-16 text-gray-900 text-sm outline-none focus:border-gray-900 transition-all duration-300"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-0 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-900 font-normal transition-colors duration-200"
                                        >
                                            {showConfirmPassword ? 'Hide' : 'Show'}
                                        </button>
                                    </div>
                                </div>

                                {/* Terms checkbox */}
                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        id="terms-register"
                                        className="mt-1 w-4 h-4 border-gray-300 rounded-sm text-gray-900 focus:ring-gray-900 cursor-pointer"
                                    />
                                    <label htmlFor="terms-register" className="text-sm text-gray-700 cursor-pointer leading-relaxed">
                                        [*] I have read and understood the{' '}
                                        <Link to="/terms" className="text-gray-900 underline font-semibold hover:text-red-700 transition-colors duration-200">
                                            Terms of Use
                                        </Link>
                                    </label>
                                </div>

                                {/* Create Account Button */}
                                <div>
                                    <button
                                        type="submit"
                                        className="bg-teal-700 text-white text-xs font-bold uppercase tracking-[0.2em] px-8 py-3 hover:bg-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
                                    >
                                        CREATE ACCOUNT
                                    </button>
                                </div>

                                {/* Divider */}
                                <div className="relative my-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200" />
                                    </div>
                                    <div className="relative flex justify-center">
                                        <span className="bg-white px-4 text-xs text-gray-400 uppercase tracking-wider">or</span>
                                    </div>
                                </div>

                                {/* Google Sign Up */}
                                <div>
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-3 border border-gray-300 rounded px-8 py-3 text-sm text-gray-700 font-medium hover:border-gray-900 hover:shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95 bg-white"
                                    >
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                        </svg>
                                        Sign up with Google
                                    </button>
                                </div>

                                {/* Bottom link */}
                                <p className="text-sm text-gray-600 mt-6">
                                    <span className="text-red-700 font-semibold hover:underline cursor-pointer transition-all duration-200" onClick={() => switchView('login')}>
                                        Not a member?
                                    </span>
                                    {' '}Already a member?{' '}
                                    <button
                                        type="button"
                                        onClick={() => switchView('login')}
                                        className="text-gray-900 font-bold uppercase tracking-wider text-sm hover:text-red-700 transition-colors duration-200"
                                    >
                                        LOGIN
                                    </button>
                                </p>
                            </form>
                        </div>
                    </div>

                    {/* Right Sidebar — Popular Links */}
                    <div className="lg:w-64 flex-shrink-0">
                        <div className={`transition-all duration-700 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                            <h3
                                className="text-sm font-bold text-red-800 uppercase tracking-[0.15em] mb-5"
                                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                            >
                                POPULAR LINKS
                            </h3>

                            <nav className="space-y-0">
                                {sidebarLinks.map((link, i) => (
                                    <Link
                                        key={i}
                                        to={link.href}
                                        onClick={(e) => {
                                            if (link.href === '/login') {
                                                e.preventDefault();
                                                switchView('login');
                                            }
                                        }}
                                        className={`block py-2 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 border-l-2 pl-3 ${link.active
                                                ? 'text-red-700 border-red-700 bg-red-50/50'
                                                : 'text-gray-600 border-transparent hover:text-red-700 hover:border-red-700 hover:bg-red-50/30 hover:pl-5'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default LoginRegister;
