import React from 'react';
import NeonButton from '../components/NeonButton.jsx'; // Import fixed with .jsx extension
import { Users, Trophy, Gamepad2, Coins, Star } from 'lucide-react';

/**
 * HomePage - The main landing page component for the Bitsky application.
 */
const HomePage = () => {
    return (
        <div className="space-y-12 pb-20 animate-fadeIn">

            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center justify-center overflow-hidden rounded-3xl mx-4 mt-4 border border-white/10 shadow-2xl bg-black">

                {/* Background Image (HomePgaeImg.jpg) */}
                <div className="absolute inset-0 z-0">
                    {/* Note: Image must be placed in the public folder to be referenced this way */}
                    <img
                        src="/HomePgaeImg.png"
                        alt="Win Big In Bitsky"
                        className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                            // Fallback style if image fails to load
                            e.target.onerror = null;
                            e.target.style.display = 'none';
                            e.target.parentNode.style.background = 'linear-gradient(to bottom, #4c1d95, #000000)';
                        }}
                    />
                </div>

                {/* Overlay Gradients */}
                <div className="absolute inset-0 bg-liner-to-t from-black/80 via-transparent to-transparent opacity-80"></div>
                <div className="absolute inset-0 bg-liner-to-r from-black/20 to-transparent"></div>


                {/* Floating Coins Animation */}
                <Coins className="absolute top-10 right-10 text-yellow-400 w-12 h-12 animate-bounce duration-3000ms drop-shadow-glow z-10 opacity-80" />
                <Star className="absolute bottom-20 left-10 text-cyan-400 w-8 h-8 animate-bounce duration-4000 delay-300 drop-shadow-glow z-10 opacity-80" />

                {/* Play Button */}
                <div className="absolute bottom-16 left-12 z-20">
                    <NeonButton variant="pink" className="px-12 py-3 text-lg shadow-[0_0_30px_rgba(217,70,239,0.4)]">Play Now</NeonButton>
                </div>
            </section>

            {/* Promo Cards Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 max-w-7xl mx-auto">
                {/* Refer a Friend Card */}
                <div className="bg-liner-to-br from-purple-900/50 to-black border border-purple-500/30 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6 hover:border-fuchsia-500 transition-colors group">
                    <div className="p-4 bg-fuchsia-600/20 rounded-full group-hover:scale-110 transition-transform">
                        <Users className="w-12 h-12 text-fuchsia-400" />
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold text-white mb-2">Refer Your Friend!</h3>
                        <p className="text-gray-400 mb-4">Invite friends and earn exclusive bonuses.</p>
                        <NeonButton variant="pink" className="text-sm">Invite</NeonButton>
                    </div>
                </div>

                {/* Excitement Bounds Card */}
                <div className="bg-liner-to-br from-purple-900/50 to-black border border-purple-500/30 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6 hover:border-cyan-500 transition-colors group">
                    <div className="p-4 bg-cyan-600/20 rounded-full group-hover:scale-110 transition-transform">
                        <Trophy className="w-12 h-12 text-cyan-400" />
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold text-white mb-2">Excitement Bounds</h3>
                        <p className="text-gray-400 mb-4">High stakes and high rewards await.</p>
                        <NeonButton variant="teal" className="text-sm">Play More</NeonButton>
                    </div>
                </div>
            </section>

            {/* Popular Games Grid */}
            <section className="px-4 max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-white italic">Popular Games</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {['Hit Route', 'Lucky Dama', 'Joker Queen', 'Blue Sky', 'Wolf Moon', 'Journey'].map((game, idx) => (
                        <div key={idx} className="bg-gray-800 rounded-xl overflow-hidden group relative border border-gray-700 hover:border-fuchsia-500 transition-all">
                            {/* Placeholder for Game Image */}
                            <div className={`h-40 w-full bg-liner-to-br ${idx % 2 === 0 ? 'from-purple-600 to-blue-800' : 'from-pink-600 to-purple-900'} flex items-center justify-center`}>
                                <Gamepad2 className="w-10 h-10 text-white/50 group-hover:text-white group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="p-3 text-center">
                                <h4 className="font-bold text-white text-sm uppercase truncate">{game}</h4>
                                <button className="mt-2 w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs py-1 rounded font-bold transition-colors">
                                    Play
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="px-4 max-w-7xl mx-auto">
                <div className="bg-liner-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 md:p-12 relative overflow-hidden border border-white/10">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-lg">
                            <h3 className="text-3xl font-bold text-white mb-2">Subscribe to our news!</h3>
                            <p className="text-purple-200 mb-6">Get regular updates on our promotions and tournaments.</p>
                            <div className="flex gap-2">
                                <input type="email" placeholder="Your email address..." className="bg-black/30 border border-purple-400/50 rounded px-4 py-2 text-white w-full focus:outline-none focus:border-cyan-400" />
                                <NeonButton variant="pink" className="whitespace-nowrap">Subscribe</NeonButton>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <div className="w-64 h-40 bg-liner-to-tr from-cyan-500 to-blue-500 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.5)] flex items-center justify-center transform rotate-3">
                                <span className="text-6xl">✉️</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;