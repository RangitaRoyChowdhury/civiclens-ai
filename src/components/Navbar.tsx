'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/report', label: 'Report Issue' },
  { href: '/city-map', label: 'City Map' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/insights', label: 'Insights' },
  { href: '/ai', label: 'AI Pipeline' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-black/[0.05] transition-all"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-12 lg:px-16 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#15803d] flex items-center justify-center transition-all group-hover:scale-105 shadow-sm shadow-[#15803d]/25">
            <Shield className="w-4 h-4 text-[#f5f8f4]" />
          </div>
          <div>
            <span 
              className="text-base font-extrabold text-[#1f2937] tracking-tight block"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              CivicLens AI
            </span>
            <span className="text-[9px] text-[#6b7280] font-semibold tracking-wider uppercase block -mt-1">
              Civic Intelligence Platform
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-[#15803d] text-white shadow-sm'
                    : 'text-[#6b7280] hover:text-[#15803d] hover:bg-[#15803d]/5'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Header Right & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#15803d]/5 border border-[#15803d]/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold text-[#15803d] tracking-wide uppercase">
              District Nodes Active
            </span>
          </div>

          {/* Hamburger menu for mobile viewport */}
          <button
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-[#6b7280] hover:text-[#1f2937] hover:bg-black/[0.02] transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden border-t border-black/[0.05] bg-white overflow-hidden"
          >
            <div className="px-6 py-4 space-y-2 flex flex-col">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-2.5 text-xs font-bold rounded-lg transition-all ${
                      isActive
                        ? 'bg-[#15803d] text-white shadow-sm'
                        : 'text-[#6b7280] hover:text-[#15803d] hover:bg-[#15803d]/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
