import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import logoImg from "@assets/New_Logo_Production_1783852156163.jpeg";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/what-we-do", label: "ماذا نفعل" },
  { href: "/services", label: "خدماتنا" },
  { href: "/products", label: "منتجاتنا" },
  { href: "/sectors", label: "القطاعات" },
  { href: "/achievements", label: "انجازاتنا" },
  { href: "/partners", label: "شركاؤنا" },
  { href: "/about", label: "من نحن" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none">
      <div className="container mx-auto max-w-7xl">
        <div className="flex h-16 items-center justify-between bg-background/80 backdrop-blur-xl border border-white/10 rounded-full px-4 md:px-6 pointer-events-auto shadow-2xl">
          
          {/* Logo & Wordmark */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <img 
              src={logoImg} 
              alt="Peregrine Logo" 
              className="h-8 w-8 rounded-full object-cover border border-white/10 transition-transform group-hover:scale-105" 
            />
            <span className="font-bold text-lg tracking-[0.2em] text-white uppercase mt-0.5">
              Peregrine
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-bold tracking-wide transition-colors px-4 py-2 rounded-full ${
                  location === link.href ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            
            <Link 
              href="/contact" 
              className="hidden lg:flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-bold hover:bg-primary/90 transition-all hover:gap-3"
            >
              تواصل معنا
              <ArrowLeft className="w-4 h-4" />
            </Link>

            <button
              className="lg:hidden text-white p-2 bg-white/5 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden mt-4 bg-background/95 backdrop-blur-xl border border-white/10 rounded-3xl p-4 mx-auto max-w-md pointer-events-auto animate-in slide-in-from-top-4 shadow-2xl">
          <div className="space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-5 py-3.5 rounded-full font-bold text-center ${
                  location === link.href ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 flex justify-center">
              <LanguageSwitcher />
            </div>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 mt-4 bg-primary text-primary-foreground px-4 py-4 rounded-full font-bold"
            >
              تواصل معنا
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}