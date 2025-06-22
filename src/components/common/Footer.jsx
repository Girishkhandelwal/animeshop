'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-8 px-4 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left - Logo / Site Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <h2 className="text-white text-2xl font-bold">ANIME APPAREL</h2>
          <p className="text-sm mt-1">Your destination for premium anime fashion.</p>
        </motion.div>

        {/* Center - Instagram Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <p className="mb-2 text-white font-medium">Follow us on Instagram</p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/gojo_visuals/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-purple-500"
            >
              <FaInstagram className="text-lg" />
                gojo_visuals
            </a>
            <a
              href="https://www.instagram.com/rohan_ramteke1612/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-purple-500"
            >
              <FaInstagram className="text-lg" />
              rohan_ramteke1612
            </a>
          </div>
        </motion.div>

        {/* Right - Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center md:text-right"
        >
          <p className="text-xs">&copy; {new Date().getFullYear()} Anime Apparel. All rights reserved.</p>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
