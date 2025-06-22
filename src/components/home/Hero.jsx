'use client';
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import Image from 'next/image';
import gojoImg from '/public/gojo/gojo.png';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  const gojoRef = useRef();

  useEffect(() => {
    AOS.init({ duration: 1200 });

    // GSAP: slight float effect on Gojo
    gsap.to(gojoRef.current, {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }, []);

  return (
    <section className="lg:min-h-screen h-[350px] md:h-[500px] bg-black text-white flex  md:flex-row items-center justify-between px-4 md:px-12 lg:px-20 relative overflow-hidden mt-16">
      {/* Left Text Content */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="z-10 w-full md:w-1/2  "
      >
        <div className=" mx-auto space-y-5 md:space-y-6 lg:space-y-10">
          {/* Continuous pulsing heading */}
          {/* CENTER TEXT */}
          <div className="flex-1  lg:space-y-4 space-y-2  lg:mt-0">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-2xl lg:text-8xl font-extrabold lg:mb-10"
            >
              <span role="img" aria-label="fire"></span> BIG ANIME BASH
            </motion.h1>
            <p className="text-xl lg:text-6xl font-bold">40% - 80% OFF</p>
            <p className="text-sm lg:text-4xl text-gray-400 lg:mb-10">LIMITED TIME DEALS</p>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="bg-gradient-to-r from-purple-600 to-red-600 lg:px-8 lg:py-5 px-4 py-1 rounded-lg font-semibold text-white shadow-lg text-[12px] lg:text-xl"
            >
              Shop Now
            </motion.button>
          </div>

        </div>
      </motion.div>

      {/* Right Gojo Image */}
      <div className="w-full md:w-1/2 z-10 flex justify-center mt-6 md:mt-0">
        <Image
          src={gojoImg}
          alt="Gojo"
          className="w-[250px] md:w-[300px] lg:w-[400px]"
          ref={gojoRef}
        />
      </div>

      {/* Decorative Element */}
      {/* <div className="hidden lg:block absolute top-0 right-[12%] w-[500px] h-[500px] bg-purple-700 rounded-full blur-3xl opacity-30 animate-pulse z-0" /> */}

      {/* Bottom blur overlay */}
      <div className="absolute bottom-0 left-0 w-full h-20 md:h-32 lg:h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-20 pointer-events-none" />
    </section>
  );
};

export default Hero;
