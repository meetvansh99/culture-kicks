import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { auth } from '../utils/firebase';
import { signOut } from 'firebase/auth';

const Home = () => {
  const navigate = useNavigate();

  // Auto logout admin if they visit home page
  useEffect(() => {
    const checkAndLogoutAdmin = async () => {
      const user = auth.currentUser;
      if (user) {
        // Check if it's admin email (you can move this to .env if needed)
        if (user.email === 'admin@culturekicks.com') {
          await signOut(auth);
          console.log('Admin auto-logged out from home page');
        }
      }
    };

    checkAndLogoutAdmin();
  }, []);

  const handleViewCollection = () => {
    navigate('/collection');
  };

  const handleScrollToCollection = () => {
    navigate('/collection');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100" />
      
      {/* Animated text */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
            <span className="block mb-4">Step Into Style.</span>
            <span className="block">Step Into Culture.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto"
        >
          Where every step tells a story. Discover premium footwear that blends contemporary style with timeless culture.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleViewCollection}
          className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          View Collection
          <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        onClick={handleScrollToCollection}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-400 hover:text-gray-600 transition-colors"
      >
        <span className="text-sm mb-2">Explore Collection</span>
        <ChevronDown size={24} />
      </motion.button>
    </div>
  );
};

export default Home;