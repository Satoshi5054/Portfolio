const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="mx-auto max-w-screen-2xl rounded-3xl border border-slate-200/80 bg-[#f8f4eb]/80 px-4 py-4 shadow-[0_14px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:rounded-full sm:px-5 sm:py-3">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <a href="#hero" className="group flex items-center gap-3">
            <div className="leading-tight pl-2 sm:pl-3">
              <h1 className="text-base font-semibold text-slate-900 sm:text-xl">
                Shaun Mondal
              </h1>
              <p className="text-xs text-slate-500">Full-Stack Developer</p>
            </div>
          </a>

          <ul className="flex w-full flex-wrap gap-2 text-sm md:w-auto md:items-center md:justify-end md:text-base">
            <li>
              <a
                href="#about"
                className="inline-flex rounded-full px-4 py-2 text-slate-600 transition-all duration-200 hover:bg-white/70 hover:text-slate-900 hover:shadow-sm"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#projects"
                className="inline-flex rounded-full px-4 py-2 text-slate-600 transition-all duration-200 hover:bg-white/70 hover:text-slate-900 hover:shadow-sm"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#resume"
                className="inline-flex rounded-full px-4 py-2 text-slate-600 transition-all duration-200 hover:bg-white/70 hover:text-slate-900 hover:shadow-sm"
              >
                Resume
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="inline-flex rounded-full bg-sky-500 px-4 py-2 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-400"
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