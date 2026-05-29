const Hero = ()=> {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <p className="text-zinc-400 text-lg mb-4">
          Hello, I'm
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Shaun Mondal
        </h1>

        <h2 className="text-2xl md:text-3xl text-zinc-300 mb-8">
          Full Stack Web Developer
        </h2>

        <p className="text-zinc-400 leading-8 max-w-2xl mx-auto mb-10">
          I build modern web applications using React,
          TypeScript, Node.js, and modern technologies.
          Passionate about creating scalable and clean user experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="bg-white text-black px-6 py-3 rounded-lg font-medium"
          >
            View Projects
          </a>

          <a
            href="https://github.com/Satoshi5054"
            target="_blank"
            className="border border-zinc-700 px-6 py-3 rounded-lg"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero