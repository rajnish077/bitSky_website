import React, { useState } from 'react';
// Components and Pages imported using explicit .jsx extension for strict environments
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import AccountPage from './pages/AccountPage.jsx';

/**
 * App - The main component providing the application structure, navigation state,
 * and global styling.
 */
const App = () => {
  // State to manage which page is currently displayed ('home' or 'account').
  // This simulates basic routing logic without using a library like React Router.
  const [activePage, setActivePage] = useState('home');

  return (
    // Global styling for dark mode and font
    <div className="min-h-screen bg-black text-white font-sans selection:bg-fuchsia-500 selection:text-white overflow-x-hidden">

      {/* 1. Navigation (always visible) */}
      <Navbar setActivePage={setActivePage} />

      {/* 2. Main Content Area */}
      <main className="pt-4">
        {/* Conditional rendering based on the activePage state */}
        {activePage === 'home' ? <HomePage /> : <AccountPage />}
      </main>

      {/* 3. Footer (always visible) */}
      <Footer />

      {/* Global CSS Styles (For custom shapes/fonts not easily done in Tailwind) */}
      <style>{`
        /* Used for the header label clip path on the My Account card */
        .clip-path-polygon {
          clip-path: polygon(10% 0, 90% 0, 100% 100%, 0% 100%);
        }
        /* Simulation for a unique, cyberpunk-style script font */
        .font-script {
          font-family: 'Brush Script MT', cursive; 
        }
        /* Custom drop shadow for neon effect */
        .drop-shadow-glow {
            filter: drop-shadow(0 0 5px rgba(232, 121, 249, 0.7));
        }
      `}</style>
    </div>
  );
};

export default App;