'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const collections = [
  {
    title: 'JJK COLLECTION',
    subtitle: 'Available',
    bg: '/collections/jjk.png',
    available: true,
  },
  {
    title: 'SOLO LEVELING',
    subtitle: 'Coming soon',
    bg: '/collections/solo.png',
    available: false,
  },
  {
    title: 'DRAGON BALL',
    subtitle: 'Coming soon',
    bg: '/collections/db.png',
    available: false,
  },
];

const AnimeCollections = () => {
  return (
    <section className="bg-black  px-6 mb-5">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-10 ">
        <h2 className="text-white text-xl lg:text-4xl font-bold uppercase">Anime Collections</h2>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="lg:px-5 lg:py-2 p-2 text-[12px] lg:text-lg bg-purple-800/60 text-white font-semibold rounded-md shadow-md  transition-all duration-300"
        >
          View All
        </motion.button>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {collections.map((col, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="relative rounded-lg overflow-hidden shadow-md group lg:mx-5"
          >
            <img
              src={col.bg}
              alt={col.title}
              className="object-cover w-full lg:h-56 h-40 group-hover:scale-105 transition-transform duration-500 ease-in-out"
              placeholder="blur"
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-center">
              <h3 className="text-md lg:text-4xl font-bold">{col.title}</h3>
              <p className={`mt-2 ${col.available ? 'text-red-500 md:text-xl text-sm' : 'text-gray-300 text-sm md:text-xl'}`}>
                {col.subtitle}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AnimeCollections;
