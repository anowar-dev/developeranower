"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import heroData from "@/app/data/heroData";
import Image from "next/image";

export default function HeroSection() {
  const roles = heroData.subtitle.split(" | ").map(r => r.trim()); // extra spaces remove
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const role = roles[roleIndex];
      if (charIndex < role.length) {
        setCurrentRole(role.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else {
        setTimeout(() => {
          setCurrentRole("");
          setCharIndex(0);
          setRoleIndex((roleIndex + 1) % roles.length);
        }, 1500);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [charIndex, roleIndex, roles]);

  return (
    <section className="min-h-[calc(100vh-5rem)] flex flex-col lg:flex-row items-center justify-center py-6 gap-8 lg:gap-16 px-4 md:px-8 lg:px-16 xl:px-20 2xl:px-24 bg-[#050816] text-white">
      {/* Image */}
      <motion.div
        className="lg:w-1/2 flex justify-center order-1 lg:order-2 "
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0, duration: 0.8 }}
      >
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-blue-500">
          <Image
            src={heroData.image}
            alt={heroData.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        className="lg:w-1/2 text-center lg:text-left order-2 lg:order-1"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Static Title */}
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
        >
          {heroData.title}
        </motion.h1>

        {/* Typing Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-blue-400 mb-6 h-8"
        >
          {currentRole}
          <span className="border-r-2 border-blue-400 ml-1 animate-pulse" />
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-base md:text-lg text-gray-400 mb-8"
        >
          {heroData.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <a
            href={heroData.ctaPrimary.link}
            className="px-6 py-3 bg-blue-600 hover:bg-transparent rounded-lg font-medium transition-colors border border-blue-600 text-white hover:text-blue-600"
          >
            {heroData.ctaPrimary.text}
          </a>

          <a
            href={heroData.ctaSecondary.link}
            className="px-6 py-3 border border-white hover:bg-white hover:text-blue-600 rounded-lg font-medium transition-colors"
          >
            {heroData.ctaSecondary.text}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
