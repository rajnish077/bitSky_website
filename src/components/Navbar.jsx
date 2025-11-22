import React, { useState } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';

/**
 * Navbar - Top navigation bar component.
 * * @param {object} props - Component props.
 * @param {function} props.setActivePage - Function to switch between 'home' and 'account' views.
 */
const Navbar = ({ setActivePage }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Function to handle page navigation and close menu if open
    const navigate = (page) => {
        setActivePage(page);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="bg-black/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

                {/* Logo */}
                <div
                    onClick={() => navigate('home')}
                    className="flex flex-col cursor-pointer group"
                >
                    <span className="text-2xl font-black italic tracking-tighter text-white">
                        BiT<span className="text-fuchsia-500">sKy</span>
                    </span>
                    <span className="text-[0.6rem] tracking-[0.3em] text-gray-400 group-hover:text-cyan-400 transition-colors">
                        CASINO & GAMES
                    </span>
                </div>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex items-center gap-8 ">
                    {['Home'].map((item) => (
                        <button
                            key={item}
                            onClick={() => item === 'Home' && navigate('home')}
                            className="text-sm font-bold uppercase hover:text-fuchsia-400 transition-colors cursor-pointer"
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Right Actions (Search, Notifications, User Profile) */}
                <div className="hidden md:flex items-center gap-4">
                    <Search className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                    <Bell className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />

                    <div
                        onClick={() => navigate('account')}
                        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                        {/* User Avatar */}
                        <div className="w-10 h-10 rounded-full bg-liner-to-r from-fuchsia-600 to-purple-600 p-0.5">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ghost"
                                className="w-full h-full rounded-full bg-gray-900 object-cover"
                                alt="User"
                            />
                        </div>
                        {/* User Info */}
                        <div className="flex flex-col leading-tight">
                            <span className="text-xs font-bold text-fuchsia-400">My Account</span>
                            <span className="text-xs font-bold">$10,240</span>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-gray-900 border-b border-gray-800 p-4 space-y-4 animate-fadeIn">
                    <button onClick={() => navigate('home')} className="block w-full text-left py-2 hover:text-fuchsia-400">Home</button>
                    <button onClick={() => navigate('account')} className="block w-full text-left py-2 hover:text-fuchsia-400">My Account</button>
                    <button className="block w-full text-left py-2 hover:text-fuchsia-400">Games</button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;