"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const specials = [
  {
    title: "Truffle Ribeye Steak",
    image: "/images/steak.jpg",
    price: "$42",
    description:
      "Premium ribeye grilled to perfection with truffle butter and roasted vegetables.",
  },
  {
    title: "Creamy Chicken Pasta",
    image: "/images/pasta.jpg",
    price: "$28",
    description:
      "Fresh handmade pasta tossed in a rich parmesan garlic cream sauce.",
  },
  {
    title: "Grilled Atlantic Salmon",
    image: "/images/salmon.jpg",
    price: "$34",
    description:
      "Fresh salmon served with asparagus, lemon butter, and seasonal herbs.",
  },
];

export default function Specials() {
  return (
    <section className="bg-[#111111] py-28 px-6">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37]">
            Chef's Selection
          </p>

          <h2 className="mt-5 text-6xl">
            Signature Specials
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Handpicked dishes prepared by our executive chefs using the
            finest seasonal ingredients.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-3">
          {specials.map((dish, index) => (
            <motion.div
              key={dish.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#171717]"
            >
              <div className="relative h-80">
                <Image
                  src={dish.image}
                  alt={dish.title}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />

                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[#D4AF37] px-4 py-2 text-black">
                  <Star fill="currentColor" size={16} />
                  Chef's Pick
                </div>
              </div>

              <div className="p-8">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-3xl">
                    {dish.title}
                  </h3>

                  <span className="text-2xl font-bold text-[#D4AF37]">
                    {dish.price}
                  </span>
                </div>

                <p className="leading-8 text-gray-400">
                  {dish.description}
                </p>

                <button className="btn-gold mt-8 w-full justify-center">
                  Order This Dish
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}