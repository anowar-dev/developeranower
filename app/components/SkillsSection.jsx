"use client";
import { motion } from "framer-motion";
import skillsData from "@/app/data/skillsData";

export default function SkillsSection() {
  return (
    <section id="skills" className="text-white scroll-m-20">
      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-6"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {skillsData.title}
      </motion.h2>

      {/* Short Description */}
      <motion.p
        className="text-center text-gray-300 max-w-3xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {skillsData.description}
      </motion.p>

      {/* Skills Grid */}
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {skillsData.categories.map((category, idx) => (
          <motion.div
            key={idx}
            className="bg-[#0c0f1e] rounded-xl p-6 border border-blue-900 shadow-md 
                       hover:border-[#3a86ff] hover:shadow-[0_0_15px_#3a86ff55] 
                       transition transform hover:scale-[1.05] cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ y: -6 }}
          >
            <h3 className="text-xl font-semibold mb-4 text-[#3a86ff] border-b border-blue-900 pb-2">
              {category.category}
            </h3>

            <ul className="grid grid-cols-2 gap-3">
              {category.skills.map((skill, i) => {
                const Icon = skill.icon;
                return (
                  <motion.li
                    key={i}
                    className="relative flex items-center gap-2 bg-[#1a1f3c] rounded-md px-3 py-2 
                               border border-blue-950 hover:border-[#3a86ff] 
                               hover:bg-[#1c2345] transition"
                    whileHover={{ scale: 1.07 }}
                  >
                    {Icon ? (
                      <Icon className={`text-lg ${skill.color}`} />
                    ) : (
                      <span className="text-lg text-gray-400">•</span>
                    )}
                    <span className="text-sm md:text-base">{skill.name}</span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}