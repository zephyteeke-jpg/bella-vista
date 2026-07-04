"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type MenuCardProps = {
  name: string;
  description: string;
  price: string;
  image: string;
};

export default function MenuCard({
  name,
  description,
  price,
  image,
}: MenuCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-neutral-900 border border-neutral-800 hover:border-yellow-500 transition-all duration-300 shadow-xl"
    >
      {/* Food Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-yellow-500 text-black px-4 py-2 rounded-full font-bold shadow-lg">
          {price}
        </div>

        {/* Chef Badge */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm">
          ⭐ Chef's Pick
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3
          className="text-2xl font-bold text-white mb-3"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {name}
        </h3>

        <p className="text-gray-400 leading-7 mb-6">
          {description}
        </p>

        <div className="flex items-center justify-between">
          <div className="text-yellow-400 text-sm">
            ⭐⭐⭐⭐⭐
          </div>

          <button className="rounded-full bg-yellow-500 px-5 py-2 font-semibold text-black transition hover:bg-yellow-400">
            Order Now
          </button>
        </div>
      </div>
    </motion.article>
  );
}