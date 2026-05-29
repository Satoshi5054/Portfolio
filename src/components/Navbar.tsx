const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="mx-auto max-w-screen-2xl rounded-full border border-slate-200/80 bg-[#f8f4eb]/80 px-5 py-3 shadow-[0_14px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-6">
          <a href="#hero" className="group flex items-center gap-3">
            <div className="leading-tight pl-3">
              <h1 className="text-lg sm:text-xl font-semibold text-slate-900">
                Shaun Mondal
              </h1>
              <p className="text-xs text-slate-500">Full-Stack Developer</p>
            </div>
          </a>

          <ul className="flex items-center gap-2 text-sm md:text-base">
          <li>
            <a
              href="#about"
              className="rounded-full px-4 py-2 text-slate-600 transition-all duration-200 hover:bg-white/70 hover:text-slate-900 hover:shadow-sm"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="rounded-full px-4 py-2 text-slate-600 transition-all duration-200 hover:bg-white/70 hover:text-slate-900 hover:shadow-sm"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#resume"
              className="rounded-full px-4 py-2 text-slate-600 transition-all duration-200 hover:bg-white/70 hover:text-slate-900 hover:shadow-sm"
            >
              Resume
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="rounded-full bg-sky-500 px-4 py-2 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-400"
            >
              Contact Me
            </a>
          </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar