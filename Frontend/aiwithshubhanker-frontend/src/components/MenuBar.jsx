import React from 'react'
import { NavLink } from 'react-router'

function MenuBar({ isOpen, setIsOpen }) {
    return (
        <div className={`fixed inset-y-0 right-0 z-20 w-1/2 transform bg-[#1E293B]/95 backdrop-blur-md transition-transform duration-300 ease-in-out md:hidden ${isOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'}`}>
            <div className="flex flex-col space-y-8 p-8 pt-24 text-lg">
                <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#38BDF8' : '#F8FAFC' })} onClick={() => setIsOpen(false)} className="border-b border-slate-700 pb-2 hover:text-sky-400 text-[#F8FAFC]">Home</NavLink>

                <NavLink to="/notes" style={({ isActive }) => ({ color: isActive ? '#38BDF8' : '#F8FAFC' })} onClick={() => setIsOpen(false)} className="border-b border-slate-700 pb-2 hover:text-sky-400 text-[#F8FAFC]">Notes</NavLink>

                <NavLink to="/blog" style={({ isActive }) => ({ color: isActive ? '#38BDF8' : '#F8FAFC' })} onClick={() => setIsOpen(false)} className="border-b border-slate-700 pb-2 hover:text-sky-400 text-[#F8FAFC]">Blog</NavLink>

                <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? '#38BDF8' : '#F8FAFC' })} onClick={() => setIsOpen(false)} className="border-b border-slate-700 pb-2 hover:text-sky-400 text-[#F8FAFC]">About</NavLink>

            </div>
        </div>
    )
}

export default MenuBar