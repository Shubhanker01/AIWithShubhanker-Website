import React from 'react'

function MainContent() {
    return (
        <div>
            <main className="min-h-screen bg-[#1E293B] text-[#F8FAFC] px-6 py-12 md:px-24">

                {/* SECTION 1: Channel Description & Notes */}
                <section className="max-w-4xl mx-auto text-center mb-20">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6  bg-clip-text text-transparent">
                        AI with Shubhanker
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-8">
                        Mastering Machine Learning through logic, not just formulas.
                        Here, we break down complex AI concepts into intuitive visual stories—from
                        Gradient Descent to Neural Networks.
                    </p>

                    {/* Notes/Resources Card */}
                    <div className="inline-block p-6 rounded-2xl bg-[#0F172A] border border-slate-700 hover:border-sky-500 transition-colors shadow-xl">
                        <h2 className="text-sky-400 font-semibold mb-2">📚 Study Resources</h2>
                        <p className="text-sm text-slate-400">
                            I'll be adding detailed PDF notes, Python notebooks, and cheat sheets
                            for every video topic. Stay tuned!
                        </p>
                    </div>
                </section>

                {/* SECTION 2: YouTube Video Grid */}
                <section className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold border-l-4 border-sky-500 pl-4">Latest Lessons</h2>
                        <a href="#" className="text-sky-400 hover:underline text-sm font-medium">View All Videos →</a>
                    </div>

                    {/* 3-Column Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {/* Video Card Component */}
                        {[1, 2, 3].map((video) => (
                            <div key={video} className="group cursor-pointer">
                                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-800 mb-4 shadow-lg ring-1 ring-slate-700 group-hover:ring-sky-500 transition-all">
                                    {/* Replace with your <iframe> or Thumbnail img */}
                                    <iframe width="560" height="315" src="https://www.youtube.com/embed/Cf51y1w99X8?si=MTQLRqaVyZDtEyp8" title="YouTube video player"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                                    <div className="flex items-center justify-center h-full text-slate-500">
                                        <span className="group-hover:scale-110 transition-transform text-4xl">▶️</span>
                                    </div>
                                </div>
                                <h3 className="font-semibold text-lg group-hover:text-sky-400 transition-colors">
                                    Gradient Descent Explained: The Mountain Analogy
                                </h3>
                                <p className="text-sm text-slate-400 mt-2">Learn the logic behind how AI minimizes error using simple steps.</p>
                            </div>
                        ))}

                    </div>
                </section>

            </main>
        </div>
    )
}

export default MainContent