"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  ChefHat,
  Leaf,
  Wine,
} from "lucide-react";

const features = [
  {
    icon: ChefHat,
    title: "Master Chefs",
    description:
      "Our chefs bring years of culinary expertise to every plate.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description:
      "Locally sourced ingredients selected daily for exceptional quality.",
  },
  {
    icon: Wine,
    title: "Premium Wines",
    description:
      "Carefully curated wines perfectly paired with every meal.",
  },
  {
    icon: Award,
    title: "Luxury Service",
    description:
      "Elegant hospitality designed to create unforgettable experiences.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#0b0b0b] py-28 px-6"
    >
      <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-2 lg:items-center">

        {/* Images */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative h-[650px] overflow-hidden rounded-[32px]">
            <Image
              src="/images/about.jpg"
              alt="Luxury Restaurant"
              fill
              className="object-cover"
            />
          </div>

          <div className="glass-card absolute -bottom-10 -right-10 p-8">
            <h2 className="text-5xl font-semibold text-[#D4AF37]">
              25+
            </h2>

            <p className="mt-2 text-gray-300">
              Years of Culinary Excellence
            </p>
          </div>
        </motion.div>

        {/* Content */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[5px] text-[#D4AF37]">
            Our Story
          </p>

          <h2 className="mt-6 text-6xl leading-tight">
            Crafted with Passion,
            <span className="block text-[#D4AF37]">
              Served with Elegance
            </span>
          </h2>

          <p className="mt-8 max-w-xl leading-8">
            At Maison Noir, every meal tells a story.
            We combine timeless recipes with modern culinary
            artistry to create unforgettable dining experiences.
            Every ingredient is carefully selected, every plate
            is beautifully presented, and every guest is treated
            like family.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="glass-card p-6"
                >
                  <Icon
                    className="mb-4 text-[#D4AF37]"
                    size={34}
                  />

                  <h3 className="text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <a
            href="#reservation"
            className="btn-gold mt-12"
          >
            Reserve Your Table
          </a>

        </motion.div>

      </div>
    </section>
  );
}