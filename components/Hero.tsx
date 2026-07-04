"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Clock4, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />

      {/* Glow */}
      <div className="absolute left-20 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
      <div className="absolute right-20 bottom-20 h-96 w-96 rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6">
        <div className="grid w-full gap-16 lg:grid-cols-2 lg:items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .9 }}
          >
            <span className="inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm uppercase tracking-[4px] text-[#D4AF37]">
              Michelin Inspired Dining
            </span>

            <h1 className="mt-8 text-6xl font-semibold leading-none md:text-8xl">
              Every Meal
              <br />
              Becomes a
              <span className="block text-[#D4AF37]">
                Memory
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg text-gray-300 leading-8">
              Experience handcrafted cuisine, exceptional wines,
              and unforgettable evenings in an atmosphere
              designed for life's finest moments.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">

              <a
                href="#menu"
                className="btn-gold"
              >
                Explore Menu
                <ArrowRight size={18} />
              </a>

              <a
                href="#reservation"
                className="btn-outline"
              >
                Reserve Table
              </a>

            </div>

            <div className="mt-12 flex items-center gap-8">

              <div>
                <h2 className="text-3xl text-[#D4AF37]">
                  25+
                </h2>

                <p>Years</p>
              </div>

              <div>
                <h2 className="text-3xl text-[#D4AF37]">
                  50K+
                </h2>

                <p>Guests</p>
              </div>

              <div>
                <h2 className="text-3xl text-[#D4AF37]">
                  4.9★
                </h2>

                <p>Rating</p>
              </div>

            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hidden lg:flex justify-end"
          >
            <div className="glass-card w-[420px] p-8">

              <div className="mb-8 flex items-center gap-3">

                <Star
                  className="text-[#D4AF37]"
                  fill="#D4AF37"
                />

                <span>
                  Michelin Inspired Experience
                </span>

              </div>

              <div className="space-y-6">

                <div className="flex items-center gap-4">
                  <CalendarDays className="text-[#D4AF37]" />
                  <div>
                    <h3 className="text-xl">
                      Reservations
                    </h3>
                    <p>Available Daily</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Clock4 className="text-[#D4AF37]" />
                  <div>
                    <h3 className="text-xl">
                      Opening Hours
                    </h3>
                    <p>11:00 AM – 11:00 PM</p>
                  </div>
                </div>

              </div>

              <a
                href="#reservation"
                className="btn-gold mt-10 w-full"
              >
                Book Your Evening
              </a>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.8,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-12 w-7 justify-center rounded-full border border-white">
          <div className="mt-2 h-3 w-1 rounded-full bg-white" />
        </div>
      </motion.div>
    </section>
  );
}