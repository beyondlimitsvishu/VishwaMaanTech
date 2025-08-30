"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Popular", href: "/popular" },
    { name: "Shorts", href: "/shorts" },
    { name: "Gaming", href: "/gaming" },
    { name: "Funny Tech", href: "/funnytech" },
    { name: "Unboxing", href: "/unboxing" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 80, damping: 20 }}
      className="bg-white shadow-lg sticky top-0 z-50"
    >
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo with animated gradient */}
        <Link
          href="/"
          className="text-2xl md:text-3xl font-extrabold hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-red-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x"
        >
          VishwaMaan Tech
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-4">
          {navLinks.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  href={link.href}
                  className={`group relative px-4 py-2 font-semibold rounded-xl transition-all duration-300 ${
                    isActive
                      ? "text-red-600"
                      : "text-gray-700 hover:text-red-600 hover:bg-gray-100"
                  }`}
                >
                  {link.name}
                  {/* Underline animation */}
                  <span
                    className={`absolute left-0 bottom-0 h-[2px] bg-red-500 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 hover:text-red-600 focus:outline-none"
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg overflow-hidden"
        >
          <div className="flex flex-col space-y-2 px-6 py-4">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 rounded-lg font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-red-600 bg-gray-100"
                        : "text-gray-700 hover:text-red-600 hover:bg-gray-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
