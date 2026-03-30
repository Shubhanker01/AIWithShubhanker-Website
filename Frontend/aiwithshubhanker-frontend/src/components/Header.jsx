import React from 'react'
import MyImage from '../assets/logo.png'

function Header() {
    return (
        <>
            <div className='grid grid-cols-2 bg-[#0F172A] text-[#F8FAFC]'>
                <div className='flex'>
                    <img src={MyImage} alt='logo' className='h-16 w-16 rounded-full'></img>
                    <h1>AIwithShubhanker</h1>
                </div>
                <div className='flex justify-end gap-10 items-center text-lg mr-1.5'>
                    <div>Home</div>
                    <div>Notes</div>
                    <div>Blog</div>
                    <div>About Me</div>

                </div>
            </div>
        </>
    )
}

export default Header