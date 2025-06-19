'use client';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

const futureItems = [
  {
    id: 1,
    title: 'Anime Printed Hoodie',
    subtitle: 'Coming Soon',
    image: '/future/hoodie.png',
    auraColor: 'from-red-900 via-red-800 to-black',
  },
  {
    id: 2,
    title: 'Full Sleeves T-Shirt',
    subtitle: 'Coming Soon',
    image: '/future/fulltshirt.png',
    auraColor: 'from-blue-900 via-indigo-800 to-blue-600',
  },
  {
    id: 3,
    title: 'Anime Printed Shirt',
    subtitle: 'Coming Soon',
    image: '/future/shirt.png',
    auraColor: 'from-blue-900 via-blue-800 to-blue-600',
  },
  {
    id: 4,
    title: 'Anime Printed Shorts',
    subtitle: 'Coming Soon',
    image: '/future/short.png',
    auraColor: 'from-red-900 via-rose-800 to-black',
  },
];

const FutureProducts = () => {
  return (
    <section className="bg-black text-white py-10 px-4 md:px-20">
      <h2 className="text-white  text-xl lg:text-4xl font-bold mb-10 uppercase"> Future Drops</h2>
      <div className="flex gap-4 overflow-x-scroll no-scrollbar scroll-smooth snap-x snap-mandatory">
        {futureItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br relative flex flex-col justify-end p-4 rounded-xl overflow-hidden shadow-lg snap-start shrink-0 w-[65%] sm:w-[50%] lg:w-[28%]"
            style={{ backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
          >
            <div className={`absolute inset-0 z-0 bg-gradient-to-br ${item.auraColor} blur-2xl opacity-30`} />
            <div className="relative z-10 flex flex-col justify-end h-full">
              <div className="flex justify-center items-center lg:h-64">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={300}
                  height={300}
                  className="object-contain w-[250px] h-[250px]"
                />
              </div>
              <div className="text-center ">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-gray-300 text-md mt-1">{item.subtitle}</p>
               
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FutureProducts;
