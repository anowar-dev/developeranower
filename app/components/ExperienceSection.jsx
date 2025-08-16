"use client";
import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import experienceData from "@/app/data/experienceData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="text-white scroll-m-20">
      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {experienceData.title}
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="text-center text-xm text-gray-400 max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
      >
        My professional journey as a web developer, trainer, and digital marketer – delivering high-quality projects and impactful learning experiences.
      </motion.p>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gray-700 h-full hidden md:block"></div>

        {experienceData.jobs.map((job, index) => {
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={index}
              className={`mb-12 flex flex-col md:flex-row items-center ${
                isLeft ? "md:justify-start" : "md:justify-end"
              }`}
              initial={{ opacity: 0, x: isLeft ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              {/* Connector Dot */}
              <div className="hidden md:flex items-center justify-center w-8 h-8 bg-[#3a86ff] rounded-full shadow-lg border border-[#1a1f3c] absolute left-1/2 transform -translate-x-1/2 z-10">
                <FaBriefcase size={16} />
              </div>

              {/* Card */}
              <div
                className={`bg-[#0c0f1e] p-6 rounded-lg shadow-lg transition hover:scale-[1.02] border border-gray-800 hover:border-[#3a86ff] w-full md:w-[48%] ${
                  isLeft ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <h3 className="text-2xl font-semibold mb-1">{job.role}</h3>
                <p className="text-blue-500 text-md mb-3">
                  {job.company} • {job.duration}
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-300 text-md leading-relaxed">
                  {job.details.map((detail, i) => (
                    <li key={i} className=" transition">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
