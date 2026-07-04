export default function Footer() {
  return (
    <footer className="bg-[#0b0b0b] border-t border-white/10 pt-20 pb-10 px-6">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}
          <div>
            <h2 className="text-4xl font-semibold">
              Maison <span className="text-[#D4AF37]">Noir</span>
            </h2>

            <p className="mt-6 text-gray-400 leading-7">
              A luxury fine dining experience crafted with passion,
              precision, and elegance. Every meal tells a story.
            </p>

            {/* Social Links (NO ICONS = NO ERRORS) */}
            <div className="mt-6 flex gap-6 text-[#D4AF37]">
              <a href="#" className="hover:text-white transition">
                Instagram
              </a>
              <a href="#" className="hover:text-white transition">
                Facebook
              </a>
              <a href="#" className="hover:text-white transition">
                Twitter
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xl mb-6">Quick Links</h3>

            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-[#D4AF37]">Home</a></li>
              <li><a href="#about" className="hover:text-[#D4AF37]">About</a></li>
              <li><a href="#menu" className="hover:text-[#D4AF37]">Menu</a></li>
              <li><a href="#reservation" className="hover:text-[#D4AF37]">Reservations</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37]">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl mb-6">Contact</h3>

            <ul className="space-y-4 text-gray-400">
              <li>123 Fine Dining Street</li>
              <li>Nairobi, Kenya</li>
              <li>+254 700 123 456</li>
              <li>reservations@maisonnoir.com</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Maison Noir. All rights reserved.</p>
          <p className="mt-4 md:mt-0">
            Crafted with elegance and attention to detail.
          </p>
        </div>

      </div>
    </footer>
  );
}