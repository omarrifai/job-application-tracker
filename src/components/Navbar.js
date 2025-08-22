import React, { useState } from 'react'
import { FaTachometerAlt, FaBriefcase, FaPlusCircle } from "react-icons/fa"
import { HiMenu, HiX } from 'react-icons/hi'
import Track from '../assets/track-job.png'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] bg-white/70 backdrop-blur-md shadow-lg rounded-2xl px-6 py-4 flex justify-between items-center z-50 border border-white/20">
      
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src={Track} alt="logo" className="w-28 h-auto object-contain" />
        <span className="text-lg font-bold text-indigo-600 tracking-wide">
          Job Tracker
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6 font-medium text-gray-700">
        <a href="/" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-indigo-100 transition">
          <FaTachometerAlt /> Dashboard
        </a>
        <a href="/add" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-indigo-100 transition">
          <FaPlusCircle /> Add Job
        </a>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button onClick={toggleMenu}>
          {isOpen ? (
            <HiX className="text-3xl text-indigo-600" />
          ) : (
            <HiMenu className="text-3xl text-indigo-600" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-white/90 backdrop-blur-md rounded-b-2xl shadow-lg flex flex-col items-center gap-6 py-8 z-40 font-medium text-gray-700 animate-fadeIn">
          <a href="/" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-indigo-100 w-3/4 justify-center" onClick={toggleMenu}>
            <FaTachometerAlt /> Dashboard
          </a>
          <a href="/add" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-indigo-100 w-3/4 justify-center" onClick={toggleMenu}>
            <FaPlusCircle /> Add Job
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
