import { motion } from "framer-motion";
import { Instagram, Mail, Twitter } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import vedioBG from "../assets/cloud2.mp4";
import Logo from "../assets/imgaes/logo4.gif";
const Footer = () => {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/30mbps/",
      label: "Instagram",
    },
    { icon: Mail, href: "mailto:hello@30mbps.com", label: "Mail" },
    { icon: Twitter, href: "https://x.com/30mbps", label: "X" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (videoRef.current) {
              videoRef.current.playbackRate = 0.5;
              videoRef.current.currentTime = 0;
              videoRef.current
                .play()
                .catch((err) => console.log("Play error:", err));
            }
          } else {
            setIsVisible(false);
            if (videoRef.current && !videoRef.current.paused) {
              videoRef.current.pause();
            }
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative bg-white overflow-x-hidden">
      {/* Video Section - No Top Gap */}
      <div className="relative w-full -mt-1">
        <motion.video
          ref={videoRef}
          initial={{ opacity: 0, scale: 1 }}
          animate={{
            opacity: isVisible ? 1 : 0,
            scale: isVisible ? 1 : 0.95,
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full h-auto block object-cover"
          muted
          playsInline
          loop
        >
          <source src={vedioBG} type="video/mp4" />
        </motion.video>
      </div>

      <footer className="relative bg-[#f0f5fc] -mt-8 sm:-mt-12 md:-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 sm:py-6 md:py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              {/* Logo */}
              <div className="flex items-center justify-center">
                <img
                  src={Logo}
                  alt="30Mbps Logo"
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain scale-350"
                />
              </div>

              <div className="text-base sm:text-lg font-medium text-gray-900 my-4 text-center px-4">
                Compress like magic
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center w-full"
              >
                {/* Copyright */}
                <div className="text-xs sm:text-sm text-gray-500 text-center mb-2">
                  © 30MBPS {new Date().getFullYear()}
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-2">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-100 hover:bg-gray-900 text-gray-600 hover:text-white flex items-center justify-center transition-colors duration-300"
                    >
                      <social.icon
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        strokeWidth={2}
                      />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
