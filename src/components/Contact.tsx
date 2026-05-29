const Contact = ()=> {
  return (
    <section className="px-6 py-20 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">
        Contact Me
      </h2>

      <p className="text-zinc-400">
        Eamil: shaunricky1984@gmail.com
      </p>
      <p className="text-zinc-400">
        LinkedIn: <a 
          href="www.linkedin.com/in/shaunmondal" 
          target="_blank"
          className="hover:text-blue-300"
          >
            www.linkedin.com/in/shaunmondal</a>
      </p>
    </section>
  )
}

export default Contact;