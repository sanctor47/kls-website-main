"use client";
import { motion } from "motion/react";
import Image from "next/image";

const images = [
  "/Step-1.png",
  "/Step-2.png",
  "/Step-3.png"
];

export function SlideInRowSection() {
  return (
    <section className="min-h-screen py-24 px-8 bg-zinc-100 flex items-center overflow-hidden">
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-7xl mx-auto">
        {images.map((src, index) => (
          <motion.div
            key={index}
            className="relative w-full md:w-1/3 h-96 rounded-xl overflow-hidden"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <Image
              src={src} 
              alt={`Slide in image ${index + 1}`} 
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}