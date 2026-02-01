import { useState } from 'react';
import { Instagram, Phone, MapPin, Lock, MessageCircle, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const [showPasswordPopup, setShowPasswordPopup] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Environment variables se data le rahe hain
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  const instagramId = import.meta.env.VITE_INSTAGRAM_ID;
  const location = import.meta.env.VITE_LOCATION;
  const mobileNumber = import.meta.env.VITE_MOBILE_NUMBER;
  const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

  // WhatsApp button handler
  const handleWhatsApp = () => {
    const message = "Hello Culture Kicks! I'm interested in your shoe collection.";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Instagram button handler
  const handleInstagram = () => {
    window.open(`https://instagram.com/${instagramId}`, '_blank');
  };

  // Call button handler
  const handleCall = () => {
    window.open(`tel:${mobileNumber}`);
  };

  // Location button handler (Google Maps)
  const handleLocation = () => {
    const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(location)}`;
    window.open(mapUrl, '_blank');
  };

  // Email button handler
  const handleEmail = () => {
    window.open('mailto:contact@culturekicks.com', '_blank');
  };

  // Lock button click handler
  const handleLockClick = () => {
    setShowPasswordPopup(true);
    setPasswordInput('');
    setPasswordError('');
  };

  // Password submit handler - YEH IMPORTANT HAI
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    
    // Check if password matches
    if (passwordInput === adminPassword) {
      // Password sahi hai toh admin-login page pe redirect karo
      navigate('/admin-login');
      setShowPasswordPopup(false);
    } else {
      // Galat password
      setPasswordError('Incorrect password. Try: admin123');
    }
  };

  return (
    <>
      {/* Main Footer */}
      <footer className="bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Top Section - Brand & Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Brand Column */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
                Culture Kicks
              </h2>
              <p className="text-gray-600 mb-6">
                Premium footwear that blends style with culture. Step into excellence.
              </p>
              <div className="flex justify-center md:justify-start space-x-4">
                <button
                  onClick={handleInstagram}
                  className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  title="Instagram"
                >
                  <Instagram className="w-5 h-5 text-gray-700" />
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="text-center md:text-left">
              <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => navigate('/collection')}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Browse Collection
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/contact')}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={handleLocation}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Store Location
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info Column */}
            <div className="text-center md:text-left">
              <h3 className="font-bold text-gray-900 mb-4">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:${mobileNumber}`} className="hover:text-gray-900">
                    {mobileNumber}
                  </a>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <button onClick={handleEmail} className="hover:text-gray-900">
                    contact@culturekicks.com
                  </button>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <button onClick={handleLocation} className="hover:text-gray-900 text-left">
                    {location}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-8 border-t border-gray-300">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Copyright */}
              <div className="text-sm text-gray-500">
                &copy; {new Date().getFullYear()} Culture Kicks. All rights reserved.
              </div>

              {/* Admin Lock Button */}
              <div className="flex items-center gap-4">
                {/* Direct Contact Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCall}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm"
                    title="Call Us"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    title="WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </button>
                </div>

                {/* Admin Lock */}
                <div className="border-l border-gray-300 pl-4">
                  <button
                    onClick={handleLockClick}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
                    title="Admin Access"
                  >
                    <div className="p-2 bg-gray-100 rounded-full group-hover:bg-gray-200 transition-colors">
                      <Lock className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">Admin Panel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Password Popup Modal */}
      {showPasswordPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 rounded-full mb-4">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Admin Access</h3>
              <p className="text-gray-600">Enter the admin password to continue</p>
            </div>

            {/* Form */}
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  autoFocus
                />
              </div>

              {passwordError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                  {passwordError}
                </div>
              )}

              {/* Hint */}
              <div className="text-sm text-gray-500 text-center">
                Hint: Check the .env file for password
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPasswordPopup(false)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                >
                  Continue to Login
                </button>
              </div>
            </form>

            {/* Test Credentials (Remove in production) */}
            <div className="mt-6 p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">For Testing:</p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>Custom Password: <span className="font-mono">admin123</span></p>
                <p>Firebase Email: <span className="font-mono">admin@culturekicks.com</span></p>
                <p>Firebase Password: <span className="font-mono">admin123456</span></p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;