"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#111111] py-28 px-6">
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
            Contact
          </p>

          <h2 className="mt-5 text-6xl">
            Get in Touch
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            We’re here to help you plan your perfect dining experience.
            Reach out for reservations, events, or special requests.
          </p>
        </motion.div>

        {/* Content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2">

          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >

            <div className="glass-card p-6 flex items-start gap-4">
              <MapPin className="text-[#D4AF37]" />
              <div>
                <h3 className="text-xl">Location</h3>
                <p className="text-gray-400">
                  123 Fine Dining Street, Nairobi, Kenya
                </p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <Phone className="text-[#D4AF37]" />
              <div>
                <h3 className="text-xl">Phone</h3>
                <p className="text-gray-400">+254 700 123 456</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <Mail className="text-[#D4AF37]" />
              <div>
                <h3 className="text-xl">Email</h3>
                <p className="text-gray-400">reservations@maisonnoir.com</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <Clock className="text-[#D4AF37]" />
              <div>
                <h3 className="text-xl">Opening Hours</h3>
                <p className="text-gray-400">
                  Mon - Sun: 11:00 AM – 11:00 PM
                </p>
              </div>
            </div>

          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-10 space-y-6"
          >

            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-xl bg-[#0b0b0b] border border-white/10 p-4 text-white"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl bg-[#0b0b0b] border border-white/10 p-4 text-white"
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              className="w-full rounded-xl bg-[#0b0b0b] border border-white/10 p-4 text-white"
            />

            <textarea
              rows={6}
              placeholder="Your Message..."
              className="w-full rounded-xl bg-[#0b0b0b] border border-white/10 p-4 text-white"
            />

            <button
              type="submit"
              className="btn-gold w-full"
            >
              Send Message
            </button>

          </motion.form>

        </div>
      </div>
    </section>
  );
}