"use client";

import { motion } from "framer-motion";
import SectionHeader from "../../components/SectionHeader";

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      {/* Animated Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <SectionHeader
          title="📬 Contact Us"
          subtitle="We’d love to hear from you!"
        />
      </motion.div>

      {/* Animated Form */}
      <motion.form
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-2xl space-y-6 mt-10 border border-gray-200"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50 placeholder-gray-400 transition-all duration-300"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50 placeholder-gray-400 transition-all duration-300"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50 placeholder-gray-400 transition-all duration-300"
        ></textarea>
        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "#c53030" }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
        >
          Send Message
        </motion.button>
      </motion.form>
    </div>
  );
}
