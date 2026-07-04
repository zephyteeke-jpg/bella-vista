"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  }

  return (
    <section
      id="reservation"
      className="bg-[#111] py-24 px-6 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="bg-neutral-900 rounded-3xl p-10 md:p-16 shadow-2xl border border-neutral-800"
        >

          <div className="text-center mb-12">

            <p className="uppercase tracking-[6px] text-yellow-500">
              Reservations
            </p>

            <h2
              className="text-5xl font-bold mt-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Book Your Table
            </h2>

            <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
              Reserve your table today and enjoy an unforgettable dining
              experience with family and friends.
            </p>

          </div>

          {submitted && (
            <div className="mb-8 rounded-2xl bg-green-600/20 border border-green-500 p-5 text-center text-green-300">
              ✅ Thank you! Your reservation request has been received.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-6"
          >

            <input
              required
              type="text"
              placeholder="Full Name"
              className="rounded-xl border border-neutral-700 bg-black p-4 outline-none focus:border-yellow-500"
            />

            <input
              required
              type="email"
              placeholder="Email Address"
              className="rounded-xl border border-neutral-700 bg-black p-4 outline-none focus:border-yellow-500"
            />

            <input
              required
              type="tel"
              placeholder="Phone Number"
              className="rounded-xl border border-neutral-700 bg-black p-4 outline-none focus:border-yellow-500"
            />

            <input
              required
              type="date"
              className="rounded-xl border border-neutral-700 bg-black p-4 outline-none focus:border-yellow-500"
            />

            <input
              required
              type="time"
              className="rounded-xl border border-neutral-700 bg-black p-4 outline-none focus:border-yellow-500"
            />

            <select
              required
              className="rounded-xl border border-neutral-700 bg-black p-4 outline-none focus:border-yellow-500"
            >
              <option value="">Number of Guests</option>
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
              <option>5 Guests</option>
              <option>6+ Guests</option>
            </select>

            <textarea
              rows={5}
              placeholder="Special Requests..."
              className="md:col-span-2 rounded-xl border border-neutral-700 bg-black p-4 outline-none resize-none focus:border-yellow-500"
            />

            <button
              type="submit"
              className="md:col-span-2 rounded-xl bg-yellow-500 py-4 text-lg font-bold text-black transition hover:bg-yellow-400"
            >
              Reserve Table
            </button>

          </form>

        </motion.div>

      </div>
    </section>
  );
}