const Hero = ()=> {
  return (
    <section className="min-h-[84vh] flex items-center px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-screen-2xl mx-auto w-full grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div className="text-left max-w-2xl">
          <p className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-800 mb-6">
            Hello, I'm Shaun Mondal
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] mb-6 text-slate-900">
            Full Stack Web Developer who likes clear, useful products.
          </h1>

          <p className="text-lg md:text-xl text-slate-600 leading-9 max-w-xl mb-10">
            I build modern web applications using React, TypeScript, Node.js,
            and practical design choices that keep the interface calm,
            readable, and easy to use.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-start">
            <a
              href="#projects"
              className="bg-slate-900 text-white px-6 py-3 rounded-full font-medium shadow-lg shadow-slate-900/10 hover:-translate-y-0.5 transition-transform"
            >
              View Projects
            </a>

            <a
              href="https://github.com/Satoshi5054"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-slate-300 bg-white/75 px-6 py-3 rounded-full text-slate-800 hover:border-slate-400 hover:bg-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="relative lg:justify-self-end w-full max-w-[26rem] mx-auto lg:mx-0">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-amber-200/70 via-white/10 to-sky-200/60 blur-2xl" />
          <div className="relative rounded-[2rem] border border-slate-200 bg-white/75 p-4 shadow-[0_30px_80px_rgba(15,23,42,0.12)] rotate-[-1.5deg]">
            <img
              src="/Profile.jpeg"
              alt="Profile"
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
            />

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
              <div className="rounded-2xl bg-amber-50 px-4 py-3 border border-amber-100">
                Clean UI
              </div>
              <div className="rounded-2xl bg-sky-50 px-4 py-3 border border-sky-100">
                Practical code
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero