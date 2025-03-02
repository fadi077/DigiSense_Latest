 

"use client"; 

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';  // or 'next/router' if on older versions
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa';
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Close menu & scroll top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    closeMenu();
  }, [router]);

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
             
            <Image
              className="h-[65px] w-auto sm:h-16 md:h-[85px] ml-3"
              src="/A-logo.png"
              alt="Digi Sense Logo"
              width={65}
              height={65}
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-gray-600 items-center">
            <li className="font-bold hover:text-green-400 list-none">
              <Link href="/">Home</Link>
            </li>
            <li className="font-bold hover:text-green-400 list-none">
              <Link href="/about">About</Link>
            </li>
            <li className="font-bold hover:text-green-400 list-none">
              <Link href="/services">Services</Link>
            </li>
            <li className="font-bold hover:text-green-400 list-none">
              <Link href="/portfolio">Portfolio</Link>
            </li>
            <li className="font-bold hover:text-green-400 list-none">
              <Link href="/contact">Contact</Link>
            </li>
            <li className="font-bold hover:text-green-400 list-none">
              <a
                href="https://wa.me/447414454657"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <FaWhatsapp className="text-green-400" />
                <span>WhatsApp</span>
              </a>
            </li>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-600 focus:outline-none">
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden">
          <ul className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <li onClick={closeMenu} className="font-bold hover:text-green-400 list-none">
              <Link href="/">Home</Link>
            </li>
            <li onClick={closeMenu} className="font-bold hover:text-green-400 list-none">
              <Link href="/about">About</Link>
            </li>
            <li onClick={closeMenu} className="font-bold hover:text-green-400 list-none">
              <Link href="/services">Services</Link>
            </li>
            <li onClick={closeMenu} className="font-bold hover:text-green-400 list-none">
              <Link href="/portfolio">Portfolio</Link>
            </li>
            <li onClick={closeMenu} className="font-bold hover:text-green-400 list-none">
              <Link href="/contact">Contact</Link>
            </li>
            <li onClick={closeMenu} className="font-bold hover:text-green-400 list-none">
              <a
                href="https://wa.me/923038087433"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <FaWhatsapp className="text-green-400" />
                <span>WhatsApp</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
