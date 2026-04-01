import React from 'react'

function MenuBar({ isOpen, setIsOpen }) {
    return (
        <div className={`fixed inset-y-0 right-0 z-20 w-1/2 transform bg-[#1E293B]/95 backdrop-blur-md transition-transform duration-300 ease-in-out md:hidden ${isOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'}`}>
            <div className="flex flex-col space-y-8 p-8 pt-24 text-lg">
                <a href="#home" onClick={() => setIsOpen(false)} className="border-b border-slate-700 pb-2 hover:text-sky-400">Home</a>
                <a href="#videos" onClick={() => setIsOpen(false)} className="border-b border-slate-700 pb-2 hover:text-sky-400">Videos</a>
                <a href="#about" onClick={() => setIsOpen(false)} className="border-b border-slate-700 pb-2 hover:text-sky-400">About</a>
                <a href="#contact" onClick={() => setIsOpen(false)} className="text-sky-400 font-semibold">Contact</a>
            </div>
        </div>
    )
}

export default MenuBar