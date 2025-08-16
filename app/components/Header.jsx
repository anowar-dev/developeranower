"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  const menuItems = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const handleClick = (name) => {
    setActive(name.toLowerCase());
    setIsOpen(false);
  };

  const menuVariants = {
    open: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
    closed: { height: 0, opacity: 0, transition: { duration: 0.3 } },
  };

  return (
    <>
      {/* Header */}
      <header className="bg-[#000032] text-white px-6 py-4 md:px-12 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-lg border-b border-blue-950">
        {/* Logo */}
        <a
          href="#"
          onClick={() => handleClick("home")}
          className="flex items-center space-x-3"
        >
          <Image
            src="/assets/images/img.jpg"
            alt="Profile Picture"
            width={40}
            height={40}
            className="rounded-full"
          />
          <h1 className="text-2xl font-bold cursor-pointer">Developer Anower</h1>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => handleClick(item.name)}
              className={`relative transition-colors duration-300 ${
                active === item.name.toLowerCase()
                  ? "text-blue-400"
                  : "hover:text-blue-400"
              }`}
            >
              {item.name}
              {active === item.name.toLowerCase() && (
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-400 rounded"
                />
              )}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden text-2xl cursor-pointer hover:text-blue-500 z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[64px] left-0 right-0 w-full max-w-full bg-[#0c2461] flex flex-col items-start py-4 overflow-hidden md:hidden z-40"
          >
            {menuItems.map((item, index) => (
              <div key={item.name} className="w-full">
                <a
                  href={item.href}
                  onClick={() => handleClick(item.name)}
                  className={`block w-full px-6 py-3 transition-colors duration-300 ${
                    active === item.name.toLowerCase()
                      ? "text-blue-400"
                      : "text-white hover:text-blue-400"
                  }`}
                >
                  {item.name}
                </a>
                {index < menuItems.length - 1 && (
                  <div className="border-b border-blue-800 mx-6"></div>
                )}
              </div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content overlap */}
      <div className="h-[64px] md:h-[64px]" />
    </>
  );
}
