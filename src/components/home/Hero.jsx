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
    <section className="lg:min-h-screen h-[350px] md:h-[500px] bg-black text-white flex  md:flex-row items-center justify-between px-4 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Left Text Content */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="z-10 w-full md:w-1/2  "
      >
        <div className=" mx-auto space-y-5 md:space-y-6 lg:space-y-10">
          {/* Continuous pulsing heading */}
          <motion.h1
            className="lg:text-8xl md:text-5xl text-3xl font-extrabold leading-tight"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            ANIME <br /> APPAREL
          </motion.h1>

          <p className="lg:text-4xl md:text-xl text-sm text-gray-300">
            Featuring Gojo T-Shirts
          </p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="lg:px-6 lg:py-3 px-4 py-2 bg-white text-black font-semibold rounded-md shadow-lg text-sm md:text-base lg:text-2xl"
          >
            Shop Now
          </motion.button>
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
