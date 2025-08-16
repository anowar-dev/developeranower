"use client";
import { motion } from "framer-motion";
import servicesData from "@/app/data/servicesData";

export default function ServicesSection() {
  return (
    <section id="services" className=" text-white scroll-m-20">
      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {servicesData.title}
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="text-center text-gray-400 max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {servicesData.subtitle}
      </motion.p>

      {/* Services Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 w-full">
        {servicesData.services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={index}
              className="bg-[#0c0f1e] border border-blue-900 p-6 rounded-xl shadow-md hover:shadow-[#3a86ff]/50 hover:border-[#3a86ff] transition-all duration-300 transform hover:scale-[1.05] cursor-pointer"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <Icon size={40} className="text-[#3a86ff]" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-center mb-2">{service.name}</h3>

              {/* Description */}
              <p className="text-gray-400 text-center text-sm">{service.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
