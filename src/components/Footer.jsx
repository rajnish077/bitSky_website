import { Youtube, Instagram, Gamepad2, Facebook } from 'lucide-react';

/**
 * Footer - Application footer component.
 */
const Footer = () => {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 py-12 mt-12">
            <div className="max-w-7xl mx-auto px-4">

                {/* Socials Bar */}
                {/* Socials Bar */}
                <div className="bg-liner-to-r from-yellow-600/20 to-yellow-900/20 border border-yellow-600/30 rounded-xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h4 className="text-xl font-bold text-yellow-500 italic">Social Media</h4>
                        {/* Using &gt;&gt; instead of raw >> to comply with JSX syntax rules */}
                        <p className="text-yellow-200/60 text-sm">Follow us on &gt;&gt;</p>
                    </div>
                    <div className="flex gap-4">
                        {[Youtube, Instagram, Gamepad2, Facebook].map((Icon, i) => (
                            <div key={i} className="w-10 h-10 bg-black/50 rounded-lg flex items-center justify-center hover:bg-yellow-600 hover:text-black transition-all cursor-pointer">
                                <Icon size={20} />
                            </div>
                        ))}
                    </div>
                </div>
                {/* Footer Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-400">
                    <div>
                        <h5 className="text-white font-bold mb-4 uppercase">Bitsky.net</h5>
                        <p className="text-xs leading-relaxed">
                            Bitsky is a global platform that provides entertainment and excitement for all.
                        </p>
                    </div>
                    <div>
                        <h5 className="text-white font-bold mb-4 uppercase">Platform</h5>
                        <ul className="space-y-2">
                            <li>Casino</li>
                            <li>Sportsbook</li>
                            <li>Live Dealer</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-white font-bold mb-4 uppercase">About Us</h5>
                        <ul className="space-y-2">
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                            <li>Responsible Gaming</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-white font-bold mb-4 uppercase">Contact</h5>
                        <ul className="space-y-2">
                            <li>support@bitsky.net</li>
                            <li>partners@bitsky.net</li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="text-center text-xs text-gray-600 mt-12 pt-8 border-t border-gray-800">
                    © 2025 Bitsky.net. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;