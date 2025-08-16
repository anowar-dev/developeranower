"use client";
import aboutData from "@/app/data/aboutData";
import { motion } from "framer-motion";
import Image from "next/image";
import about from "@/public/assets/images/portfolio/about.png"

export default function About() {
  return (
    <section id="about" className="text-white scroll-m-20">
      <div className="w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE IMAGE */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src={about}
            alt="Md. Anower Hossan"
            width={350}
            height={600}
            className="rounded-2xl w-full shadow-lg border-2 border-blue-900"
          />
        </motion.div>

        {/* RIGHT SIDE CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6">{aboutData.title}</h2>
          <p className="text-lg text-gray-300 leading-relaxed whitespace-pre-line">
            {aboutData.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
