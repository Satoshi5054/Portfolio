const Navbar = ()=>{
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Shaun Mondal
        </h1>

        <ul className="flex items-center gap-6 text-sm md:text-base">
          <li>
            <a
              href="#about"
              className="text-zinc-400 hover:text-white transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="text-zinc-400 hover:text-white transition"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#resume"
              className="text-zinc-400 hover:text-white transition"
            >
              Resume
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="text-zinc-400 hover:text-white transition"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar