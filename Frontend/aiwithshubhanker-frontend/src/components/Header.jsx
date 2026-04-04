import React, { useState } from 'react'
import MyImage from '../assets/logo.png'
import MenuBar from './MenuBar'
import { NavLink } from 'react-router'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    return (
        <>
            <div className='fixed z-50 grid grid-cols-2 bg-[#0F172A] text-[#F8FAFC] w-full'>
                <div className='flex items-center gap-3 ml-1.5'>
                    <img src={MyImage} alt='logo' className='h-16 w-16 rounded-full'></img>
                    <h1 className='font-bold sm:text-2xl text-lg'>AIwithShubhanker</h1>
                </div>
                <div className='flex justify-end items-center mr-8 sm:hidden'>
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="fixed z-50 group flex h-10 w-10 flex-col items-center justify-center space-y-1.5 rounded-md border border-slate-700 bg-slate-900 transition-all hover:border-sky-400 focus:outline-none sm:hidden cursor-pointer">
                        <div className="relative w-6 h-5">
                            {/* Top Line */}
                            <span className={`absolute block h-0.5 w-6 bg-slate-50 rounded-full transition-all duration-300 ease-in-out
          ${isMenuOpen ? 'top-2 rotate-45' : 'top-0'}`}
                            ></span>

                            {/* Middle Line */}
                            <span className={`absolute top-2 block h-0.5 w-6 bg-slate-50 rounded-full transition-all duration-200 ease-in-out
          ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}
                            ></span>

                            {/* Bottom Line */}
                            <span className={`absolute block h-0.5 w-6 bg-slate-50 rounded-full transition-all duration-300 ease-in-out
          ${isMenuOpen ? 'top-2 -rotate-45' : 'top-4'}`}
                            ></span>
                        </div>

                    </button>
                </div>

                <div className='sm:flex justify-end gap-10 items-center text-lg mr-8 hidden'>
                    <div><NavLink to="/" style={({isActive}) => ({color: isActive ? '#38BDF8' : '#F8FAFC'})}>Home</NavLink></div>
                    <div><NavLink to="/notes" style={({isActive}) => ({color: isActive ? '#38BDF8' : '#F8FAFC'})}>Notes</NavLink></div>
                    <div><NavLink to="/blog" style={({isActive}) => ({color: isActive ? '#38BDF8' : '#F8FAFC'})}>Blog</NavLink></div>
                    <div><NavLink to="/about" style={({isActive}) => ({color: isActive ? '#38BDF8' : '#F8FAFC'})}>About Me</NavLink></div>

                </div>

            </div>
            <MenuBar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
        </>
    )
}

export default Header