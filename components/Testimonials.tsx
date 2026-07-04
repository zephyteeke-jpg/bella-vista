"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James Carter",
    role: "Food Blogger",
    image: "/images/customer1.jpg",
    text: "An absolutely unforgettable dining experience. Every dish felt like art on a plate.",
  },
  {
    name: "Sophia Williams",
    role: "Travel Influencer",
    image: "/images/customer2.jpg",
    text: "The ambiance, the service, and the food were all world-class. Truly Michelin-level.",
  },
  {
    name: "Daniel Kim",
    role: "Business Executive",
    image: "/images/customer3.jpg",
    text: "Easily one of the best restaurants I’ve ever visited. The attention to detail is unmatched.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#0b0b0b] py-28 px-6">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37]">
            Testimonials
          </p>

          <h2 className="mt-5 text-6xl">
            What Our Guests Say
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Real experiences from guests who have dined with us and
            experienced our signature hospitality.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card p-8"
            >
              {/* Stars */}
              <div className="mb-6 flex gap-1 text-[#D4AF37]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} fill="currentColor" size={18} />
                ))}
              </div>

              {/* Text */}
              <p className="leading-8 text-gray-300">
                “{t.text}”
              </p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white">
                    {t.name}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}