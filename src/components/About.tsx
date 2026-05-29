const About = () => {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-8 py-20 max-w-screen-2xl mx-auto">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-700 mb-3">
          About Me
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          A builder who likes clean code and clear products.
        </h2>
      </div>

      <div className="max-w-5xl space-y-6">
        <p className="text-slate-700 leading-8 text-base md:text-lg max-w-3xl text-justify">
          I am a Full-Stack Developer with experience building modern web
          applications using React, TypeScript, Next.js, Node.js, and
          PostgreSQL. My projects range from business administration
          platforms and real-time chat systems to payment applications and
          machine learning solutions.
        </p>

        <p className="text-slate-500 leading-8 max-w-3xl text-justify">
          I like combining strong structure with a little visual polish so a
          product feels professional without becoming distracting. That helps
          me explain my work clearly in interviews and also shows that I care
          about both usability and presentation.
        </p>

        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm text-emerald-700 shadow-sm backdrop-blur-sm">
            Clean architecture
          </span>
          <span className="rounded-full border border-amber-200 bg-white/80 px-4 py-2 text-sm text-amber-700 shadow-sm backdrop-blur-sm">
            Performance focused
          </span>
          <span className="rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm text-sky-700 shadow-sm backdrop-blur-sm">
            User experience first
          </span>
        </div>
      </div>
    </section>
  )
}

export default About