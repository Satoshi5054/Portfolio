const Resume = () => {
    return (
        <section id="resume" className="px-6 py-20 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">
                Resume
            </h2>

            <div className="flex gap-4">
                <a
                    href="/Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black px-6 py-3 rounded-lg"
                >
                    View Resume
                </a>

                <a
                    href="/resume.pdf"
                    download
                    className="border border-zinc-700 px-6 py-3 rounded-lg"
                >
                    Download
                </a>
            </div>
        </section>
    )
}

export default Resume