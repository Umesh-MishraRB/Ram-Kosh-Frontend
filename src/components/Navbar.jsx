import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, Link, replace } from 'react-router'
import { AuthContext } from '../contexts/AuthContext'
import { toast } from 'react-toastify'
const Navbar = () => {

    const check = useContext(AuthContext)
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    // Logout function
    const handleLogout = async () => {
        try {
            const res = await fetch(
                "/api/auth/logout",
                {
                    method: "POST",
                    credentials: "include"
                }
            )

            if (res.ok) {
               
                window.location.replace("/")
                
                check.setIsAuthenticated(false)
                setOpen(false)
            } else {
                console.log("Logout failed:", res.status)
            }

        } catch (error) {
            console.log("Logout error:", error)
        }
    }
 

    const navItems = [
        {
            name: check.isAuthenticated ? "ABOUT" : "HERITAGE",
            path: check.isAuthenticated ? ("/about") : '#'
        },
        {
            name: check.isAuthenticated ? "HOME" : "DIETIES",
            path: check.isAuthenticated ? ("/home") : '#deities'
        },
        {
            name: 'CONTACTS',
            path: check.isAuthenticated ? ("/contact") : '#footer'
        }
    ]

    return (
        <nav className="flex justify-between p-4 sm:p-6 bg-[#f5ebe0] h-20 items-center border-2 font-bold sticky top-0 z-10">

            {/* Logo */}
            <div
                className="cursor-pointer"
                onClick={() => navigate('/home')}
            >
                <span className="text-[#7c2d12] text-2xl">RAM</span>
                <span className="text-[#d4af37] text-2xl">KOSH</span>
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex gap-6 lg:gap-10 text-[14px]">
                {navItems.map(item => (
                    <li key={item.name}>
                        <a href={item.path}>{item.name}</a>
                    </li>
                ))}
            </ul>

            {/* Desktop Login / Logout */}
            <button
                onClick={() =>
                    check.isAuthenticated
                        ? handleLogout()
                        : navigate('/login')
                }
                className="hidden md:block border-2 p-2 px-7 border-[#9a3412] text-[#9a3412] hover:text-white hover:bg-[#9a3412] text-[12px] duration-200"
            >
                {check.isAuthenticated ? "LOGOUT" : "LOGIN"}
            </button>

            {/* Mobile Menu Button */}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                className="md:hidden relative w-10 h-10 flex items-center justify-center border-2 border-[#9a3412]"
            >
                <span className={`absolute h-[2px] w-5 bg-[#7c2d12] transition-all duration-300 ${open ? 'rotate-45' : '-translate-y-[6px]'}`} />

                <span className={`absolute h-[2px] w-5 bg-[#7c2d12] transition-all duration-300 ${open ? 'opacity-0' : 'opacity-100'}`} />

                <span className={`absolute h-[2px] w-5 bg-[#7c2d12] transition-all duration-300 ${open ? '-rotate-45' : 'translate-y-[6px]'}`} />
            </button>

            {/* Mobile Navigation */}
            <div
                className={`md:hidden absolute top-full left-0 w-full bg-[#f5ebe0] border-x-2 border-[#9a3412]/30 overflow-hidden transition-all duration-500 ${open ? 'max-h-80 border-b-2 border-t-4 border-t-[#d4af37]' : 'max-h-0 border-0'}`}
            >

                <ul className="flex flex-col px-6 text-[14px]">
                    {navItems.map(item => (
                        <li
                            key={item.name}
                            className=" border border-[#7c2d12]/15"
                        >
                            <a
                                href={item.path}
                                onClick={() => setOpen(false)}
                                className="block py-4 text-[#7c2d12] hover:text-[#d4af37] duration-200 transition-all "
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Login / Logout */}
                <div className="px-6 pb-6">
                    <button
                        onClick={() => {
                            if (check.isAuthenticated) {
                                handleLogout()
                            } else {
                                setOpen(false)
                                navigate('/login')
                            }
                        }}
                        className="w-full border-2 p-2 border-[#9a3412] text-[#9a3412] hover:text-white hover:bg-[#9a3412] text-[12px] duration-200"
                    >
                        {check.isAuthenticated ? "LOGOUT" : "LOGIN"}
                    </button>
                </div>

            </div>

        </nav>
    )
}

export default Navbar