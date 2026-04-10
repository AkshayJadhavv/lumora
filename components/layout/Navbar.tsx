"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, X, ChevronDown } from 'lucide-react';

const services = [
  { title: 'Brand Identity', href: '/services/brand-identity', description: 'Create a unique brand personality that resonates with your audience.' },
  { title: 'Web Design', href: '/services/web-design', description: 'Modern, responsive websites that convert visitors into customers.' },
  { title: 'UI/UX Design', href: '/services/ui-ux-design', description: 'User-centered design that delivers exceptional experiences.' },
  { title: 'Motion Graphics', href: '/services/motion-graphics', description: 'Dynamic animations that bring your brand to life.' },
  { title: 'Illustration', href: '/services/illustration', description: 'Custom illustrations that tell your unique story.' },
  { title: 'Creative Strategy', href: '/services/creative-strategy', description: 'Data-driven strategies that drive business growth.' },
];

const resources = [
  { title: 'Case Studies', href: '/case-studies', description: 'Real-world examples of our successful projects.' },
  { title: 'Blog', href: '/blog', description: 'Insights and updates from our team.' },
  { title: 'Resources', href: '/resources', description: 'Free design resources and templates.' },
  { title: 'FAQ', href: '/faq', description: 'Answers to common questions.' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', hasDropdown: true },
    { label: 'Resources', hasDropdown: true },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-900">Lumora</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6" ref={dropdownRef}>
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                {item.hasDropdown ? (
                  <>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors py-2"
                    >
                      {item.label}
                      <ChevronDown className={cn(
                        "h-4 w-4 transition-transform",
                        openDropdown === item.label && "rotate-180"
                      )} />
                    </button>
                    
                    {openDropdown === item.label && (
                      <div className="absolute left-0 mt-2 w-80 rounded-lg bg-white border border-gray-100 shadow-lg py-2 z-50">
                        {(item.label === 'Services' ? services : resources).map((subItem) => (
                          <Link
                            key={subItem.title}
                            href={subItem.href}
                            className="block px-4 py-2 hover:bg-gray-50 transition-colors"
                            onClick={() => setOpenDropdown(null)}
                          >
                            <div className="text-sm font-medium text-gray-900">{subItem.title}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{subItem.description}</div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href!}
                    className={cn(
                      "text-gray-700 hover:text-gray-900 transition-colors py-2",
                      pathname === item.href && "text-gray-900 font-semibold"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-md p-2 text-gray-600 hover:bg-gray-100 focus:outline-none md:hidden"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.hasDropdown ? (
                  <div className="py-2">
                    <div className="px-3 py-2 text-sm font-medium text-gray-900">
                      {item.label}
                    </div>
                    <div className="pl-4 space-y-1">
                      {(item.label === 'Services' ? services : resources).map((subItem) => (
                        <Link
                          key={subItem.title}
                          href={subItem.href}
                          className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {subItem.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href!}
                    className={cn(
                      "block px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md",
                      pathname === item.href && "text-gray-900 bg-gray-50"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}