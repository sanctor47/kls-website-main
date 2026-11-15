"use client";
import { motion } from "motion/react";
import Image from "next/image";

export function ScaleImageSection() {
  return (
    <section className="h-screen flex items-center justify-center bg-zinc-900 overflow-hidden px-4">
      <motion.div
        className="relative w-full max-w-5xl h-[80vh] rounded-2xl overflow-hidden"
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <Image
          src="/Cleaning.png" 
          alt="Scaling background" 
          fill
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </motion.div>
    </section>
  );
}