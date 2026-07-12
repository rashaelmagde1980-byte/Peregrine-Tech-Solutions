import React from "react";
import { Link } from "wouter";
import { Facebook, Instagram, Mail, Phone, MapPin, ArrowLeft } from "lucide-react";
import logoImg from "@assets/New_Logo_Production_1783852156163.jpeg";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img 
                src={logoImg} 
                alt="Peregrine Logo" 
                className="h-12 w-auto rounded object-contain transition-transform group-hover:scale-105" 
              />
              <span className="font-bold font-bold text-3xl tracking-[0.1em] text-primary uppercase mt-1">
                Peregrine
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              حلول تقنية متكاملة ومبتكرة تخدم الشركات وتدفع بها نحو المستقبل بسرعة ودقة كالصقر.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/share/1JkaGyC6AK/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/peregrine_tech_solutions?igsh=MTA4MDV3eTcxYzVlbA==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 inline-block">روابط سريعة</h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "من نحن" },
                { href: "/services", label: "خدماتنا" },
                { href: "/products", label: "منتجاتنا" },
                { href: "/achievements", label: "انجازاتنا" },
                { href: "/sectors", label: "القطاعات" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 inline-block">القطاعات</h4>
            <ul className="space-y-3">
              {[
                { href: "/sectors/education", label: "قطاع التعليم" },
                { href: "/sectors/health", label: "قطاع الصحة" },
                { href: "/sectors/management", label: "قطاع الإدارة" },
                { href: "/sectors/cybersecurity", label: "الأمن السيبراني" },
                { href: "/sectors/ai", label: "الذكاء الاصطناعي" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 inline-block">تواصل معنا</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:01558387387" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <span dir="ltr">0155 838 7387</span>
                </a>
              </li>
              <li>
                <a href="mailto:peregrinetechsolutions@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm">peregrinetechsolutions@gmail.com</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span>المركز الرئيسي للشركة</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Peregrine. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}