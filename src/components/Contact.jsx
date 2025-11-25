import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Phone, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const sparkles = [
    { position: "top-24 left-[12%]", delay: 0, size: "w-6 h-6" },
    { position: "top-40 right-[18%]", delay: 0.5, size: "w-5 h-5" },
    { position: "bottom-36 left-[20%]", delay: 1, size: "w-5 h-5" },
    { position: "bottom-48 right-[10%]", delay: 1.5, size: "w-6 h-6" },
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden bg-white">
      
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white via-[#d7e9f7] to-[#cfe8ff]" />

      {/* Soft blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-[#d9e9f7] to-transparent opacity-40" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#c6def2] rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d7e9f5] rounded-full blur-3xl opacity-20" />
      </div>

      {/* Sparkles */}
      {sparkles.map((s, i) => (
        <motion.div
          key={i}
          className={`absolute ${s.position} hidden lg:block pointer-events-none`}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: s.delay * 0.15, duration: 0.4 }}
        >
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: s.delay,
            }}
          >
            <Sparkles className={`${s.size} text-gray-300`} strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative max-w-3xl mx-auto text-center z-10">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-gray-900 mb-8"
        >
          Need help rescuing your data?
        </motion.h2>

        {/* Sub-text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-xl md:text-2xl text-gray-600 max-w-xl mx-auto leading-relaxed mb-12"
        >
           Schedule a pickup and a <span className="font-semibold">30Mbps Techie</span> 
          will assist you right at your doorstep.
        </motion.p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6 z-10">

          {/* Book Now button */}
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="/"
            className="relative inline-flex items-center gap-3 px-10 py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-full font-semibold text-lg shadow-md hover:shadow-xl transition-all overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 100%" }}
            />
            <Phone className="relative z-10 w-5 h-5" />
            <span className="relative z-10">Book Now</span>
          </motion.a>

          {/* WhatsApp Chat */}
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="https://wa.me/1234567890"
            target="_blank"
            className="relative inline-flex items-center gap-3 px-10 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-semibold text-lg shadow-md hover:shadow-xl transition-all overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 100%" }}
            />
            <MessageCircle className="relative z-10 w-5 h-5" />
            <span className="relative z-10">Chat on WhatsApp</span>
          </motion.a>

        </div>
      </div>
    </div>
  );
};

export default ContactSection;
