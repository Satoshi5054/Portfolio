import { useState } from "react";

const Contact = () => {
  const [showEmail, setShowEmail] = useState(false);

  return (
    <section id="contact" className="w-full py-20">
      <h2 className="text-3xl font-bold mb-6 text-left text-slate-900">
        Contact Me
      </h2>

      <div className="flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => setShowEmail((current) => !current)}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-slate-700 shadow-[0_14px_40px_rgba(15,23,42,0.06)] cursor-pointer transition-transform hover:-translate-y-0.5"
        >
          <img src="/email-8-svgrepo-com.svg" alt="Email" className="h-6 w-6" />
          <span>{showEmail ? "shaunricky1984@gmail.com" : "Email"}</span>
        </button>

        <a
          href="https://github.com/Satoshi5054"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-slate-700 shadow-[0_14px_40px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-0.5"
        >
          <img src="/github-142-svgrepo-com.svg" alt="GitHub" className="h-6 w-6" />
          <span>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/shaunmondal"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-slate-700 shadow-[0_14px_40px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-0.5"
        >
          <img src="/linkedin-icon-2-logo-svgrepo-com.svg" alt="LinkedIn" className="h-6 w-6" />
          <span>LinkedIn</span>
        </a>
      </div>
    </section>
  )
}

export default Contact;