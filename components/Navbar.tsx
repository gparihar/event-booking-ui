const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 py-6">
      <div className="flex items-center justify-between px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
        <h1 className="text-2xl font-bold text-white">
          Eventify
        </h1>

        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          <li className="hover:text-orange-400 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-orange-400 cursor-pointer transition">
            Events
          </li>

          <li className="hover:text-orange-400 cursor-pointer transition">
            Tickets
          </li>

          <li className="hover:text-orange-400 cursor-pointer transition">
            Contact
          </li>
        </ul>

        <button className="bg-orange-500 hover:bg-orange-600 transition px-5 py-2 rounded-full font-medium">
          Book Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;