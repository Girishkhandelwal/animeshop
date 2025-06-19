'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import React from 'react';
import { FaStar } from 'react-icons/fa';

const featuredItems = [
    {
        id: 1,
        name: 'Gojo Satoru',
        price: 699,
        originalPrice: 999,
        rating: 4.6,
        reviews: 3201,
        image: '/products/gojo-tshirt.png',
        auraColor: 'from-purple-700 via-indigo-500 to-blue-600',
    },
    {
        id: 2,
        name: 'Ryomen Sukuna',
        price: 699,
        originalPrice: 899,
        rating: 4.3,
        reviews: 2581,
        image: '/products/sukuna-tshirt.png',
        auraColor: 'from-red-800 via-rose-600 to-pink-500',
    },

    {
        id: 3,
        name: 'Gojo Satoru',
        price: 699,
        originalPrice: 999,
        rating: 4.6,
        reviews: 3201,
        image: '/products/gojo-tshirt.png',
        auraColor: 'from-purple-700 via-indigo-500 to-blue-600',
    },

    {
        id: 4,
        name: 'Ryomen Sukuna',
        price: 699,
        originalPrice: 899,
        rating: 4.3,
        reviews: 2581,
        image: '/products/sukuna-tshirt.png',
        auraColor: 'from-red-800 via-rose-600 to-pink-500',
    },
];

const FeaturedDesigns = () => {
    return (
        <section className="bg-black text-white py-10 px-4 ">

            <div className="flex items-center justify-between flex-wrap gap-4 mb-10 px-2">
                <h2 className="text-white text-xl lg:text-4xl font-bold uppercase">Featured Designs</h2>

  <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="lg:px-5 lg:py-2 p-2 text-[12px] lg:text-lg bg-purple-800/60 text-white font-semibold rounded-md shadow-md  transition-all duration-300"
        >
          View All
        </motion.button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {featuredItems.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br relative p-3 rounded-xl overflow-hidden shadow-lg"
                        style={{ backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                    >
                        <div
                            className={`absolute inset-0 z-0 bg-gradient-to-br ${item.auraColor} blur-2xl opacity-20`}
                        />
                        <div className="relative z-10">
                            <Image
                                src={item.image}
                                alt={item.name}
                                width={400}
                                height={400}
                                className="w-full h-auto rounded-md mx-auto"
                            />
                            <h3 className="text-sm font-bold">{item.name}</h3>

                            <div className="flex items-center gap-2 ">
                                <p className="text-white text-lg font-semibold">₹{item.price}</p>
                                <p className="line-through text-sm text-gray-400">₹{item.originalPrice}</p>
                            </div>
                            <div className='lg:flex lg: gap-2'>


                                <div className="flex items-center gap-2 mt-2 text-sm">
                                    <span className="bg-green-600 px-2 py-[2px] rounded-full text-white flex items-center gap-1">
                                        <FaStar className="text-yellow-300 text-xs" /> {item.rating}
                                    </span>

                                    <span className="bg-purple-600/20 text-purple-300 text-xs px-2 py-1 rounded-md">
                                        ✅ Trusted
                                    </span>

                                </div>

                                <div className="flex flex-wrap items-center  gap-2 mt-2">
                                    <span className="bg-purple-600/20 text-purple-300 text-xs px-2 py-1 rounded-md">
                                        ✅ Free Delivery
                                    </span>
                                </div>

                            </div>


                            <button className="w-full mt-4 py-2 text-sm bg-purple-600/20 text-purple-300 text-xs px-2 py-1 rounded-md text-black rounded-md hover:scale-105 transition-transform duration-200">
                                Buy Now
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedDesigns;
