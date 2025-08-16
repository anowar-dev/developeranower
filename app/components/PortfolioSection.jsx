"use client";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import portfolioData from "@/app/data/portfolioData";
import Image from "next/image";

export default function PortfolioSection() {
  return (
    <section id="projects" className=" text-white scroll-m-20
    ">
      {/* Section Title */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold mb-4">{portfolioData.title}</h2>
        {portfolioData.subtitle && (
          <p className="max-w-2xl mx-auto text-gray-300 text-lg">
            {portfolioData.subtitle}
          </p>
        )}
      </motion.div>

      {/* Project Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.projects.map((project, index) => (
          <motion.div
            key={index}
            className="relative group overflow-hidden rounded-lg shadow-lg border border-blue-950 hover:border-[#3a86ff] bg-[#0c0f1e]"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
          >
            {/* Project Image */}
            <div className="relative w-full h-60">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-contain transform group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center items-center p-6 text-center">
              <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
              <p className="text-gray-300 text-sm mb-4">{project.description}</p>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-transparent border border-blue-600 text-white hover:text-blue-600 rounded-lg transition-all duration-300"
              >
                Live Preview <FaExternalLinkAlt />
              </a>
            </div>

            {/* Tech Stack */}
            <div className="p-4">
              <h4 className="text-sm font-medium text-gray-400 mb-2">Tech Used:</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-[#1a1f3c] text-xs rounded-md border border-blue-900"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
