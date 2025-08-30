"use client";

import { motion } from "framer-motion";
import SectionHeader from "../../components/SectionHeader";

export default function Services() {
  const services = [
    {
      title: "Tech Reviews",
      desc: "In-depth reviews of the latest gadgets and devices.",
    },
    {
      title: "Video Content Creation",
      desc: "Professional tech video production and editing services.",
    },
    {
      title: "Consultation",
      desc: "Expert advice on tech trends, gadgets, and software solutions.",
    },
  ];

  return (
    <div className="bg-white min-h-screen py-12">
      {/* Animated Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <SectionHeader
          title="Our Services"
          subtitle="What we offer to our community"
        />
      </motion.div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white border rounded-2xl shadow-lg p-6 hover:shadow-xl hover:-translate-y-2 transition"
          >
            <h3 className="text-2xl font-semibold text-red-600 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
