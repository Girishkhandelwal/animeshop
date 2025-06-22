'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaInstagram, FaCartPlus } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="bg-black/90 backdrop-blur-sm text-white py-4 px-6 md:px-12 lg:px-20 fixed top-0 left-0 w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo / Brand */}
        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-purple-500 via-red-500 to-yellow-500 text-transparent bg-clip-text drop-shadow-lg"
        >
          CurseWear
        </motion.h1>


        {/* Nav Links */}
        <nav className="hidden md:flex gap-8 text-sm lg:text-base">
          <Link href="/" className="relative group">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/collections" className="relative group">
            Collections
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/about" className="relative group">
            About
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </nav>

        {/* Right CTA + Insta */}
        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="bg-gradient-to-r from-purple-600 to-red-600 p-2 rounded-md hover:opacity-90 transition"
          >
            <FaCartPlus />
          </Link>

          <a
            href="https://instagram.com/rohan_ramteke1612/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md bg-gradient-to-r from-purple-600 to-red-600 hover:opacity-90 transition"
          >
            <FaInstagram className="text-white text-lg" />
          </a>
        </div>


      </div>
    </header>
  );
};

export default Header;
