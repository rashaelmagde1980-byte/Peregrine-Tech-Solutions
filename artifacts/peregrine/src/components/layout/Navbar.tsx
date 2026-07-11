import React from "react";
import { Link, useLocation } from "wouter";
import { Facebook, Instagram, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "خدماتنا" },
  { href: "/products", label: "منتجاتنا" },
  { href: "/sectors", label: "القطاعات" },
  { href: "/achievements", label: "انجازاتنا" },
  { href: "/partners", label: "شركاؤنا" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-primary/30">
              <span className="font-bold text-xl">P</span>
            </div>
            <span className="font-bold text-2xl tracking-tight text-secondary">
              Peregrine
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative group">
              <button 
                className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-primary transition-colors py-8"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                ماذا نفعل <ChevronDown className="w-4 h-4" />
              </button>
              
              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div 
                  className="absolute top-full right-0 w-80 bg-white shadow-xl rounded-xl border border-gray-100 p-4 animate-in fade-in slide-in-from-top-4"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <div className="space-y-4">
                    <div className="group/item hover:bg-gray-50 p-3 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                      <h4 className="font-bold text-primary mb-1">حلول تقنية (Tic Solution)</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">تقنية حلول متكاملة ومبتكرة تخدم الشركات، مصممة بأعلى معايير الجودة لتواكب تسارع المستقبل.</p>
                    </div>
                    <div className="group/item hover:bg-gray-50 p-3 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                      <h4 className="font-bold text-primary mb-1">إدارة الأعمال (Business Management)</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">حلول شاملة لإدارة وتطوير الأعمال، تمنحك السيطرة الكاملة والرؤية الواضحة لنمو مؤسستك.</p>
                    </div>
                    <div className="group/item hover:bg-gray-50 p-3 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                      <h4 className="font-bold text-primary mb-1">حل المشكلات (Problem Solving)</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">حلول ذكية وسريعة لأصعب التحديات، نعتمد على التحليل الدقيق لابتكار طرق غير تقليدية.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors ${
                  location === link.href ? "text-primary" : "text-gray-700 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Socials & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 border-r border-gray-200 pr-4">
              <a href="https://www.facebook.com/share/1JkaGyC6AK/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#1877F2] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/peregrine_tech_solutions?igsh=MTA4MDV3eTcxYzVlbA==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#E4405F] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top-2">
          <div className="container mx-auto px-4 py-4 space-y-2">
            <div className="mb-4 pb-4 border-b border-gray-100 space-y-4">
              <h4 className="font-bold text-gray-900 px-4">ماذا نفعل</h4>
              <div className="bg-gray-50 p-3 rounded-lg">
                <h5 className="font-semibold text-primary text-sm mb-1">حلول تقنية</h5>
                <p className="text-xs text-gray-600">تقنية حلول متكاملة ومبتكرة تخدم الشركات.</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <h5 className="font-semibold text-primary text-sm mb-1">إدارة الأعمال</h5>
                <p className="text-xs text-gray-600">حلول لإدارة وتطوير الأعمال.</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <h5 className="font-semibold text-primary text-sm mb-1">حل المشكلات</h5>
                <p className="text-xs text-gray-600">حلول ذكية وسريعة لأصعب التحديات.</p>
              </div>
            </div>
            
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium ${
                  location === link.href ? "bg-primary/5 text-primary" : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="flex items-center gap-4 px-4 pt-4 mt-2 border-t border-gray-100">
              <a href="https://www.facebook.com/share/1JkaGyC6AK/" target="_blank" rel="noopener noreferrer" className="text-gray-500">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/peregrine_tech_solutions?igsh=MTA4MDV3eTcxYzVlbA==" target="_blank" rel="noopener noreferrer" className="text-gray-500">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}