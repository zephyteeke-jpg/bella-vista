"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { menu } from "@/data/menu";
import MenuCard from "./MenuCard";

const categories = [
  "All",
  "Pizza",
  "Pasta",
  "Burger",
  "Steak",
  "Seafood",
  "Dessert",
  "Drinks",
];

export default function Menu() {
  const [selected, setSelected] = useState("All");

  const filteredMenu =
    selected === "All"
      ? menu
      : menu.filter((item) => item.category === selected);

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-black via-[#111] to-black py-24 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="uppercase tracking-[6px] text-yellow-500">
            Our Menu
          </p>

          <h2
            className="text-5xl md:text-6xl font-bold mt-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Signature Dishes
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Every dish is carefully crafted using premium ingredients,
            authentic recipes, and a passion for exceptional dining.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelected(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selected === category
                  ? "bg-yellow-500 text-black shadow-lg"
                  : "bg-neutral-900 text-white hover:bg-yellow-500 hover:text-black"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards */}
        <motion.div
          layout
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-10"
        >
          {filteredMenu.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              description={item.description}
              image={item.image}
              price={item.price}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}