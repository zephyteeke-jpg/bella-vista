"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Reservations", href: "#reservation" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link href="#home" onClick={() => setOpen(false)}>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-wide text-white">
            Maison <span className="text-[#D4AF37]">Noir</span>
          </h1>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-10 lg:flex">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="relative text-white hover:text-[#D4AF37] transition"
              >
                {link.name}

                <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-[#D4AF37] transition-all duration-300 hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#reservation"
          className="hidden lg:inline-flex btn-gold"
        >
          Book Table
        </a>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col px-6 py-6">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-5 text-lg text-white border-b border-white/10 hover:text-[#D4AF37] transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#reservation"
              onClick={() => setOpen(false)}
              className="btn-gold mt-8 w-full justify-center"
            >
              Book Table
            </a>

          </div>
        </div>
      )}
    </header>
  );
}