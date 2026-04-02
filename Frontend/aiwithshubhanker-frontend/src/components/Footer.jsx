import React from 'react'

function Footer() {
    return (
        <div>
            <footer className="bg-[#0F172A] border-t border-slate-800 pt-12 pb-8 px-6 md:px-24">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* Column 1: Brand & Mission */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-sky-400">AI with Shubhanker</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Simplifying Machine Learning through logic and visual intuition.
                            Teaching the concepts behind the code.
                        </p>
                    </div>

                    {/* Column 2: Resources */}
                    <div>
                        <h4 className="text-[#F8FAFC] font-semibold mb-4 uppercase tracking-wider text-xs">Learning</h4>
                        <ul className="space-y-2 text-slate-400 text-sm">
                            <li><a href="#" className="hover:text-sky-400 transition-colors">Video Lectures</a></li>
                            <li><a href="#" className="hover:text-sky-400 transition-colors">Handwritten Notes</a></li>
                            <li><a href="#" className="hover:text-sky-400 transition-colors">Python Projects</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Connect */}
                    <div>
                        <h4 className="text-[#F8FAFC] font-semibold mb-4 uppercase tracking-wider text-xs">Connect</h4>
                        <div className="flex space-x-5">
                            {/* YouTube Icon Placeholder */}
                            <a href="https://youtube.com/@AIwithShubhanker" className="text-slate-400 hover:text-red-500 transition-colors text-2xl">
                                <i className="fab fa-youtube"></i>
                            </a>
                            {/* LinkedIn Icon Placeholder */}
                            <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors text-2xl">
                                <i className="fab fa-linkedin"></i>
                            </a>
                            {/* GitHub Icon Placeholder */}
                            <a href="#" className="text-slate-400 hover:text-white transition-colors text-2xl">
                                <i className="fab fa-github"></i>
                            </a>
                        </div>
                    </div>

                </div>

                {/* Bottom Copyright Bar */}
                <div className="pt-8 border-t border-slate-800 text-center">
                    <p className="text-slate-500 text-xs">
                        &copy; {new Date().getFullYear()} AI with Shubhanker. Built with React & Tailwind.
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Footer