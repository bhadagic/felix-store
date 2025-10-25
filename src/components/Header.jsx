"use client";

import Link from "next/link";
import React, { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-800 p-4 top-0 z-50 text-white sticky ">
      <nav className="p-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold">
          <Link href="/products">Felix It's Shop</Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-white">
          <li><Link href="/products" className="hover:text-blue-400">Home</Link></li>
          <li><Link href="/" className="hover:text-blue-400">About</Link></li>
          <li><Link href="/products" className="hover:text-blue-400">Products</Link></li>
          <li><Link href="/" className="hover:text-blue-400">Blogs</Link></li>
        </ul>

        <div className="flex items-center space-x-4 cursor-pointer md:hidden gap-4">
            <div className="flex items-center cursor-pointer"><span>(0)</span>
                <svg className="w-6 h-6 text-white ml-1 hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.2 6M17 13l1.2 6M6 19a1 1 0 100 2 1 1 0 000-2zm12 0a1 1 0 100 2 1 1 0 000-2z"/>
                </svg>
            </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden focus:outline-none">
            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                 ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-700 px-4 pb-4 space-y-2">
          <Link href="/products" className="block hover:text-blue-400">Home</Link>
          <Link href="/" className="block hover:text-blue-400">About</Link>
          <Link href="/products" className="block hover:text-blue-400">Products</Link>
          <Link href="/" className="block hover:text-blue-400">Blogs</Link>
        </div>
      )}
    </header>
  );
}
