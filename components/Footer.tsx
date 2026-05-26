const Footer = () => {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">
            Eventify
          </h2>

          <p className="text-gray-400 mt-2">
            Modern Event Ticket Booking Platform
          </p>
        </div>

        <div className="flex gap-6 text-gray-400">
          <a href="#" className="hover:text-orange-400 transition">
            Home
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            Events
          </a>

          <a href="#" className="hover:text-orange-400 transition">
            Contact
          </a>
        </div>

        <p className="text-gray-500 text-sm">
          © 2026 Eventify. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;