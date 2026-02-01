import { motion } from 'framer-motion';
import { Instagram, Phone, MapPin, MessageCircle, Mail } from 'lucide-react';

const Contact = () => {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  const instagramId = import.meta.env.VITE_INSTAGRAM_ID;
  const location = import.meta.env.VITE_LOCATION;
  const mobileNumber = import.meta.env.VITE_MOBILE_NUMBER;

  const contactMethods = [
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Call Us',
      detail: mobileNumber,
      action: () => window.open(`tel:${mobileNumber}`),
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      title: 'WhatsApp',
      detail: 'Quick chat & orders',
      action: () => {
        const message = "Hello Culture Kicks! I'd like to know more about your products.";
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
      },
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      title: 'Instagram',
      detail: `@${instagramId}`,
      action: () => window.open(`https://instagram.com/${instagramId}`, '_blank'),
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Visit Store',
      detail: location,
      action: () => {
        const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(location)}`;
        window.open(mapUrl, '_blank');
      },
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Get in Touch</h1>
          <p className="text-gray-600">We're here to help you step into style</p>
        </motion.div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {contactMethods.map((method, index) => (
            <motion.button
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={method.action}
              className="bg-white rounded-xl p-6 shadow border border-gray-200 hover:shadow-md transition-shadow text-left"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 rounded-lg">
                  {method.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{method.title}</h3>
                  <p className="text-gray-600 text-sm">{method.detail}</p>
                  <div className="mt-3 text-blue-600 text-sm font-medium">
                    Click to connect →
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Store Hours */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Store Hours</h2>
          <div className="space-y-2">
            {[
              { day: 'Monday - Friday', time: '10:00 AM - 8:00 PM' },
              { day: 'Saturday', time: '10:00 AM - 9:00 PM' },
              { day: 'Sunday', time: '11:00 AM - 7:00 PM' },
            ].map((schedule) => (
              <div key={schedule.day} className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-700">{schedule.day}</span>
                <span className="font-medium text-gray-900">{schedule.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;