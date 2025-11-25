"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  FileImage,
  FileVideo,
  FileText,
  File,
  Zap,
  Shield,
  ArrowRight,
  Folder,
  RefreshCcw
  
} from "lucide-react";
import Logo from "../assets/imgaes/logo4.gif";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  const navLinks = [{ href: "#how", label: "How it works" }];

const toolsData = [
  {
    id: 1,
    icon: FileVideo,
    title: "Videos & Photos Rescue",
    color: "#C4D9FF",
    description: (
      <>
        Convert old memories from <strong>CDs, DVDs, MiniDV tapes</strong>,
        SD cards, old phones, and hard drives. Delivered digitally inside your vault.
      </>
    ),
  },
  {
    id: 2,
    icon: FileImage,
    title: "Important Files Rescue",
    color: "#C5BAFF",
    description: (
      <>
        Digitize and compress <strong>work documents, PDFs, archives</strong>,
        spreadsheets, legal files, and academic records.
      </>
    ),
  },
  {
    id: 3,
    icon: FileText,
    title: "Document Scanning",
    color: "#E8F9FF",
    description: (
      <>
        We scan, process, OCR, and categorize your <strong>physical documents</strong>.
        Perfect for institutes, offices, schools, and legal departments.
      </>
    ),
  },
  {
    id: 4,
    icon: RefreshCcw,
    title: "Digital Refresh",
    color: "#FFEFD6",
    description: (
      <>
        Old files too large? Wrong format?  
        We <strong>refresh + optimize</strong> them for modern devices.
      </>
    ),
  },
];


  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-6xl">
        <div
          className="hidden md:flex items-center justify-between 
          px-5 py-2.5 
          bg-white/20 
          backdrop-blur-xl 
          rounded-2xl 
          border border-white/30
          shadow-md"
        >
          <div className="flex items-center gap-10">
            {/* Desktop Logo */}

            {/* Desktop Logo */}
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl overflow-hidden">
                <img
                  src={Logo}
                  alt="Logo"
                  className="object-contain w-full h-full scale-350"
                />
              </div>
            </a>

            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100/60 transition-all"
                >
                  {link.label}
                </a>
              ))}

              <div
                className="relative"
                onMouseEnter={() => setIsToolsOpen(true)}
                onMouseLeave={() => setIsToolsOpen(false)}
              >
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100/60 transition-all">
                  Tools
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isToolsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {isToolsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[650px]"
                    >
                      <div className="bg-white/95 backdrop-blur-2xl rounded-2xl border border-gray-200/50 p-4 shadow-md">
                        <div className="px-3 py-2 mb-3 border-b border-gray-100">
                          <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                            Compress Tools
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Fast, Secure and free to use
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {toolsData.map((tool, index) => (
                            <motion.a
                              key={index}
                              href="#"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.03 }}
                              className="relative flex gap-3 p-3 rounded-xl hover:bg-gray-50/80 transition-all duration-200 group"
                            >
                              {tool.badge && (
                                <div className="absolute top-2 right-2">
                                  <span
                                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                      tool.badge === "Popular"
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-green-100 text-green-700"
                                    }`}
                                  >
                                    {tool.badge}
                                  </span>
                                </div>
                              )}
                              <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all"
                                style={{ backgroundColor: tool.color }}
                              >
                                <tool.icon
                                  className="w-5 h-5 text-gray-800"
                                  strokeWidth={3}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1">
                                  <h4 className="text-sm font-semibold text-gray-900">
                                    {tool.title}
                                  </h4>
                                  <ArrowRight className="w-3 h-3 text-gray-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                </div>
                                 <p className="text-xs text-gray-600 leading-relaxed mt-0.5 [&>strong]:font-bold">
                                  {tool.description}
                                </p>
                              </div>
                            </motion.a>
                          ))}
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <a
                            href="/tools"
                            className="flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all group"
                          >
                            <span>View all tools</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Join waitlist
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>

              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden bg-white/50 backdrop-blur-2xl rounded-2xl border border-gray-200/50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Mobile Logo */}
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl overflow-hidden">
                <img
                  src={Logo}
                  alt="Logo"
                  className="object-contain w-full h-full scale-350"
                />
              </div>
            </a>

            <div className="flex items-center gap-2">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 bg-gray-900 text-white rounded-lg text-xs font-semibold shadow-sm"
              >
                Join
              </a>

              {/* Hamburger Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 hover:bg-gray-100/60 rounded-lg transition-colors"
                aria-label="Toggle menu"
              >
                <motion.div
                  animate={
                    isMenuOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }
                  }
                  className="w-4 h-0.5 bg-gray-900 rounded-full"
                />
                <motion.div
                  animate={
                    isMenuOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }
                  }
                  className="w-4 h-0.5 bg-gray-900 rounded-full"
                />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-gray-200/50 bg-white/40 backdrop-blur-xl"
              >
                <div className="p-4 space-y-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all"
                    >
                      {link.label}
                    </a>
                  ))}

                  {/* Mobile Tools Section */}
                  <div className="pt-2">
                    <button
                      onClick={() => setIsToolsOpen(!isToolsOpen)}
                      className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-all"
                    >
                      Tools
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isToolsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isToolsOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden space-y-1 mt-1 pl-3"
                        >
                          {toolsData.map((tool, index) => (
                            <a
                              key={index}
                              href="#"
                              className="flex items-center gap-3 p-2.5 rounded-lg bg-white/50 hover:bg-white/80 transition-all"
                            >
                              <div
                                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm"
                                style={{ backgroundColor: tool.color }}
                              >
                                <tool.icon
                                  className="w-4 h-4 text-gray-700"
                                  strokeWidth={2.5}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <div className="text-xs font-semibold text-gray-900">
                                    {tool.title}
                                  </div>
                                  {tool.badge && (
                                    <span
                                      className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                                        tool.badge === "Popular"
                                          ? "bg-blue-100 text-blue-700"
                                          : "bg-green-100 text-green-700"
                                      }`}
                                    >
                                      {tool.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-gray-600 line-clamp-1">
                                  {tool.description}
                                </div>
                              </div>
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Backdrop overlay */}
      <AnimatePresence>
        {isToolsOpen && !isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/5 backdrop-blur-[2px] z-40 hidden md:block"
            onClick={() => setIsToolsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
