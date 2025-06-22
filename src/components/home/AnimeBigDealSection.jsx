'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AnimeBigDealBanner() {
  return (
    <section className="relative bg-black text-white py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* LEFT - GOJO */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex flex-col items-center"
        >
          <Image
            src="/gojo.png"
            alt="Gojo"
            width={300}
            height={400}
            className="object-contain"
          />
          <button className="mt-4 bg-purple-700 hover:bg-purple-800 px-6 py-2 rounded-lg">
            Gojo Collection
          </button>
        </motion.div>

        {/* CENTER TEXT */}
        <div className="flex-1 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl font-extrabold"
          >
            <span role="img" aria-label="fire">🔥</span> BIG ANIME BASH
          </motion.h2>
          <p className="text-3xl mt-2">40% - 80% OFF</p>
          <p className="mt-1 text-gray-400">LIMITED TIME DEALS</p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="mt-4 bg-gradient-to-r from-purple-600 to-red-600 px-8 py-3 rounded-lg"
          >
            Shop Now
          </motion.button>
        </div>

        {/* RIGHT - SUKUNA */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex flex-col items-center"
        >
          <Image
            src="/sukuna.png"
            alt="Sukuna"
            width={300}
            height={400}
            className="object-contain"
          />
          <button className="mt-4 bg-red-700 hover:bg-red-800 px-6 py-2 rounded-lg">
            Sukuna Collection
          </button>
        </motion.div>
      </div>
    </section>
  );
}
