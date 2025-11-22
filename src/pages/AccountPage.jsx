import React, { useState } from 'react';
import InputField from '../components/InputField.jsx'; // Added .jsx extension
import NeonButton from '../components/NeonButton.jsx'; // Added .jsx extension
import { User, Wallet, CreditCard, Users } from 'lucide-react';

/**
 * AccountPage - User profile and account management form.
 * Implements React state for form data handling.
 */
const AccountPage = () => {
    // State for all form fields as requested
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        username: '',
        dob: '',
        email: '',
        phone: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        // In a real application, this is where you would send data to a backend API.
    };

    return (
        <div className="px-4 py-8 max-w-5xl mx-auto animate-fadeIn">
            <div className="flex flex-col gap-8">

                {/* Top Status Bar (Currency/Account Info) */}
                <div className="flex flex-wrap justify-between items-center gap-4 bg-black/40 p-4 rounded-xl border border-gray-800">
                    <div className="flex items-center gap-4">
                        <div className="bg-fuchsia-900/50 text-fuchsia-400 px-4 py-1 rounded-full border border-fuchsia-500/30 font-mono text-sm flex items-center gap-2">
                            <span className="w-2 h-2 bg-fuchsia-500 rounded-full animate-pulse"></span>
                            Bit Market
                        </div>
                    </div>
                    <div className="bg-green-900/30 text-green-400 px-6 py-2 rounded-full border border-green-500/30 font-bold shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                        $ 10,265.00 <span className="text-xs ml-1 opacity-70">USD</span>
                    </div>
                </div>

                {/* Tabs - Simulation of basic functionality */}
                <div className="flex flex-wrap gap-0 border-b border-gray-800">
                    {[
                        { name: 'My Account', icon: User, active: true },
                        { name: 'Wallet', icon: Wallet, active: false },
                        { name: 'All Transactions', icon: CreditCard, active: false },
                        { name: 'My Affiliates', icon: Users, active: false }
                    ].map((tab, idx) => (
                        <button
                            key={idx}
                            // Basic tab functionality: just showing the current tab as active
                            className={`
                 relative px-8 py-3 text-sm font-bold uppercase tracking-wider transition-all
                 ${tab.active ? 'text-white' : 'text-gray-500 hover:text-gray-300'}
               `}
                        >
                            {/* Skewed Tab Shape Background (Active state) */}
                            {tab.active && (
                                <div className="absolute inset-0 bg-liner-to-t from-fuchsia-900/50 to-transparent border-b-2 border-fuchsia-500 transform skew-x-12 z-0"></div>
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                                <tab.icon size={16} /> {tab.name}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Main Account Card */}
                <div className="relative bg-gray-900/80 border border-gray-700 rounded-2xl p-1 mt-4 shadow-2xl">
                    {/* Tech Borders Decorative */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-fuchsia-500 rounded-tl-lg"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-fuchsia-500 rounded-tr-lg"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-fuchsia-500 rounded-bl-lg"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-fuchsia-500 rounded-br-lg"></div>

                    {/* Header Label (My Account) */}
                    <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                        <div className="bg-fuchsia-600 text-white px-12 py-2 text-sm font-bold uppercase tracking-widest clip-path-polygon">
                            My Account
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 pt-12">
                        {/* Profile Picture Section */}
                        <div className="col-span-1 flex flex-col items-center justify-start border-r border-gray-800/50 pr-0 lg:pr-8">
                            <div className="relative w-40 h-40 mb-4">
                                {/* Hexagon/Tech border simulation */}
                                <div className="absolute inset-0 border-2 border-fuchsia-500/50 rounded-xl rotate-3"></div>
                                <div className="absolute inset-0 border-2 border-cyan-500/50 rounded-xl -rotate-3"></div>
                                <img
                                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ghost"
                                    alt="Profile"
                                    className="w-full h-full object-cover rounded-xl shadow-lg relative z-10 bg-gray-800"
                                />
                                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 z-20 bg-fuchsia-600 p-1 rounded-full border-4 border-gray-900">
                                    <User size={16} className="text-white" />
                                </div>
                            </div>
                            <h2 className="text-2xl font-bold text-white">Ghost Rider</h2>
                            <p className="text-fuchsia-400 text-sm">Level 5 VIP</p>
                        </div>

                        {/* Form Section */}
                        <div className="col-span-1 lg:col-span-2">
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                                {/* Input Fields using the reusable component */}
                                <InputField
                                    label="First Name"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="Enter your first name"
                                />
                                <InputField
                                    label="Last Name"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder="Enter your last name"
                                />
                                <InputField
                                    label="User Name"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="@username"
                                />
                                <InputField
                                    label="Date of Birth"
                                    type="date"
                                    name="dob"
                                    value={formData.dob}
                                    onChange={handleChange}
                                />
                                <InputField
                                    label="Email Address"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                />
                                <InputField
                                    label="Phone Number"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+1 (555) 000-0000"
                                />

                                <div className="md:col-span-2 flex justify-end mt-4">
                                    <NeonButton type="submit" variant="pink" className="w-full md:w-auto px-12">
                                        Save Profile
                                    </NeonButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;