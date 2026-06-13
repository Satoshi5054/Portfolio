const Resume = () => {
    return (
        <section id="resume" className="w-full py-20">
            <h2 className="text-3xl font-bold mb-6 text-left text-slate-900">
                Resume
            </h2>

            <div className="flex flex-wrap gap-4 justify-start">
                <a
                    href="/Resume_3.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-sky-500 text-white px-6 py-3 rounded-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-sky-400 font-medium shadow-md shadow-sky-200"
                >
                    View Resume
                </a>

                <a
                    href="/Resume_3.pdf"
                    download
                    className="border border-sky-200 px-6 py-3 rounded-lg text-sky-700 transition-colors duration-200 hover:bg-sky-50"
                >
                    Download
                </a>
            </div>
        </section>
    )
}

export default Resume