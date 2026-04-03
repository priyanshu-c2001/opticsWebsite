'use client';

import { useState } from 'react';
import { Search, Heart, ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom'; 
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
    const [searchExpanded, setSearchExpanded] = useState(false);
    const [mobileSearchExpanded, setMobileSearchExpanded] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const { totalItems, setSidebarOpen } = useCart();
    const { totalItems: wishlistCount } = useWishlist();
    const [mobileActiveDropdown, setMobileActiveDropdown] = useState(null);

    const navLinks = [
        {
            label: 'EYEGLASSES',
            categories: ['Men', 'Women', 'Kids'],
        },
        {
            label: 'SUNGLASSES',
            categories: ['Men', 'Women', 'Kids'],
        },
        {
            label: 'CONTACTS',
            categories: ['Daily Wear', 'Monthly', 'Colored'],
        },
        {
            label: 'SPECIAL POWER',
            categories: ['Blue Light', 'Progressive', 'Reading'],
        },
    ];

    return (
        <nav className="bg-black/80 backdrop-blur-md sticky top-0 z-40">
            <div className="max-w-full px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 gap-4">
                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-white hover:text-gray-300 transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>

                    {/* Left - Navigation Links (Desktop) */}
                    <div className="hidden lg:flex gap-8 flex-1">
                        {navLinks.map((link) => (
                            <div
                                key={link.label}
                                className="relative"
                                onMouseEnter={() => setActiveDropdown(link.label)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <Link
                                    to={`/${link.label.toLowerCase()}`}
                                    className="text-sm font-semibold text-white py-2 hover:text-gray-300 transition-colors whitespace-nowrap"
                                >
                                    {link.label}
                                </Link>

                                {/* Desktop Dropdown Menu */}
                                {activeDropdown === link.label && (
                                    <div className="absolute left-0 mt-0 bg-white border border-gray-200 rounded-md shadow-lg animate-in fade-in zoom-in-95 duration-200 z-50">
                                        <div className="py-2 min-w-40">
                                            {link.categories.map((category) => (
                                                <Link
                                                    key={category}
                                                    to={`/${link.label.toLowerCase()}/${category.toLowerCase()}`}
                                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors"
                                                >
                                                    {category}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Center - Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-600 rounded flex items-center justify-center">
                                <span className="text-white font-bold text-sm sm:text-lg italic">RB</span>
                            </div>
                            <span className="text-xs text-gray-300 font-semibold whitespace-nowrap md:block">
                                GENUINE SINCE 1937
                            </span>
                        </Link>
                    </div>

                    {/* Right - Search, Wishlist, Cart, Profile */}
                    <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end">
                        {/* Search Bar - Desktop */}
                        <div
                            className="relative hidden sm:block"
                            onMouseEnter={() => setSearchExpanded(true)}
                            onMouseLeave={() => setSearchExpanded(false)}
                        >
                            <div
                                className={`flex items-center gap-2 transition-all duration-300 overflow-hidden ${searchExpanded ? 'bg-white rounded-full w-56 md:w-64 px-4 py-2' : ''
                                    }`}
                            >
                                <Search className={`w-5 h-5 flex-shrink-0 ${searchExpanded ? 'text-gray-900' : 'text-white'}`} />
                                {searchExpanded && (
                                    <input
                                        type="text"
                                        placeholder="What are you looking for?"
                                        className="bg-transparent text-gray-900 text-sm outline-none w-full placeholder-gray-500"
                                        autoFocus
                                    />
                                )}
                            </div>
                        </div>

                        {/* Search Icon Mobile */}
                        <button
                            className="sm:hidden text-white hover:text-gray-300 transition-colors"
                            onClick={() => setMobileSearchExpanded(!mobileSearchExpanded)}
                        >
                            <Search className="w-5 h-5" />
                        </button>

                        {/* Wishlist Icon */}
                        <Link to="/wishlist" className="relative text-white hover:text-gray-300 transition-colors">
                            <Heart className="w-5 h-5" />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px] animate-in zoom-in duration-200">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        {/* Cart Icon */}
                        <button onClick={() => setSidebarOpen(true)} className="relative text-white hover:text-gray-300 transition-colors">
                            <ShoppingCart className="w-5 h-5" />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 w-4.5 h-4.5 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px] animate-in zoom-in duration-200">
                                    {totalItems}
                                </span>
                            )}
                        </button>

                        {/* Profile Icon with Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setProfileDropdownOpen(true)}
                            onMouseLeave={() => setProfileDropdownOpen(false)}
                            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                        >
                            <button className="text-white hover:text-gray-300 transition-colors">
                                <User className="w-5 h-5 mt-2" />
                            </button>

                            {/* Profile Dropdown */}
                            {profileDropdownOpen && (
                                <div className="absolute right-0 mt-0 w-48 bg-white border border-gray-200 rounded-md shadow-lg animate-in fade-in zoom-in-95 duration-200 z-50 top-full">
                                    <Link
                                        to="/login"
                                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors border-b border-gray-100"
                                    >
                                        Login / Register
                                    </Link>
                                    <Link
                                        to="/orders"
                                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-red-600 transition-colors"
                                    >
                                        Orders
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Mobile Search Bar */}
                {mobileSearchExpanded && (
                    <div className="sm:hidden animate-in slide-in-from-top duration-300 border-t border-gray-700 py-3 px-4">
                        <div className="flex items-center gap-2 bg-white rounded-full w-full px-4 py-2">
                            <Search className="w-5 h-5 text-gray-900 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder="What are you looking for?"
                                className="bg-transparent text-gray-900 text-sm outline-none w-full placeholder-gray-500"
                                autoFocus
                            />
                        </div>
                    </div>
                )}

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden animate-in slide-in-from-top duration-300 border-t border-gray-700">
                        <div className="py-4 space-y-2">
                            {navLinks.map((link) => (
                                <div key={link.label}>
                                    <button
                                        onClick={() => setMobileActiveDropdown(mobileActiveDropdown === link.label ? null : link.label)}
                                        className="w-full text-left px-4 py-3 text-white font-semibold hover:bg-gray-700/50 transition-all duration-200 flex items-center justify-between"
                                    >
                                        {link.label}
                                        <ChevronDown
                                            className={`w-4 h-4 transition-transform duration-300 ${mobileActiveDropdown === link.label ? 'rotate-180' : ''
                                                }`}
                                        />
                                    </button>

                                    {/* Mobile Dropdown Menu */}
                                    {mobileActiveDropdown === link.label && (
                                        <div className="animate-in slide-in-from-top duration-200 bg-gray-900/50">
                                            {link.categories.map((category) => (
                                                <Link
                                                    key={category}
                                                    to={`/${link.label.toLowerCase()}/${category.toLowerCase()}`}
                                                    className="block px-8 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700/50 transition-all duration-200"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    {category}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;