import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '+919876543210';

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  const handleBuyNow = () => {
    const message = `Hello Culture Kicks! I want to buy:\n\n*${product.name}*\nPrice: ₹${product.price}\nSize: [Please specify size]\nColor: [Please specify color]`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-200/50 transition-all duration-300"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-xl mb-6 bg-gray-100">
        <img
          src={product.imageUrl || 'https://via.placeholder.com/400x400'}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Product Info */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 min-h-[2.5rem]">
          {product.description || 'Premium footwear with exceptional comfort and style.'}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            ₹{product.price?.toLocaleString() || '0'}
          </span>
          <span className="text-sm px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
            {product.category || 'Footwear'}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleViewDetails}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
        >
          <Eye size={18} />
          Details
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleBuyNow}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
        >
          <ShoppingBag size={18} />
          Buy Now
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;