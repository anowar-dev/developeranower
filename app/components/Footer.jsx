"use client";
import { motion } from "framer-motion";
import { FaFacebook, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";
import { socialLinks } from "@/app/data/socialLinks";

export default function Footer() {
  return (
    <footer className=" text-gray-400 py-8 md:py-12 xl:py-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-6">
        
        {/* Brand / Name */}
        <motion.h2
          className="text-2xl font-bold text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Developer Anower
        </motion.h2>

        {/* Social Icons */}
        <motion.div
          className="flex gap-6 text-2xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors duration-300"
          >
            <FaFacebook />
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-colors duration-300"
          >
            <FaGithub />
          </a>
          <a
            href={socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition-colors duration-300"
          >
            <FaYoutube />
          </a>
        </motion.div>

        {/* Divider */}
        <div className="h-[1px] bg-gray-700 w-full max-w-xl"></div>

        {/* Copyright */}
        <motion.p
          className="text-sm text-gray-500 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          &copy; {new Date().getFullYear()} Md. Anower Hossan. All Rights Reserved.
        </motion.p>
      </div>
    </footer>
  );
}
