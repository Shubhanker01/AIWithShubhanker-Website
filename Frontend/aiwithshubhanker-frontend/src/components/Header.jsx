import React, { useState } from 'react'
import MyImage from '../assets/logo.png'
import MenuBar from './MenuBar'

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
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="group flex h-10 w-10 flex-col items-center justify-center space-y-1.5 rounded-md border border-slate-700 bg-slate-900 transition-all hover:border-sky-400 focus:outline-none sm:hidden cursor-pointer">

                        <span className="block h-0.5 w-6 rounded-full bg-slate-50 transition-all group-hover:bg-sky-400"></span>

                        <span className="block h-0.5 w-6 rounded-full bg-slate-50 transition-all group-hover:bg-sky-400"></span>

                        <span className="block h-0.5 w-6 rounded-full bg-slate-50 transition-all group-hover:bg-sky-400"></span>

                    </button>
                </div>

                <div className='sm:flex justify-end gap-10 items-center text-lg mr-8 hidden'>
                    <div>Home</div>
                    <div>Notes</div>
                    <div>Blog</div>
                    <div>About Me</div>

                </div>
                <MenuBar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
            </div>
        </>
    )
}

export default Header