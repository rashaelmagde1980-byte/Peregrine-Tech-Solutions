import React, { useState } from "react";
import { Globe, ChevronDown } from "lucide-react";

const LANGUAGES = [
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "zh-CN", label: "中文" },
  { code: "ru", label: "Русский" },
  { code: "tr", label: "Türkçe" }
];

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("ar");

  const changeLanguage = (code: string) => {
    setCurrentLang(code);
    setIsOpen(false);
    
    // Google translate injects a select element
    const checkSelect = setInterval(() => {
      const selectElement = document.querySelector(".goog-te-combo") as HTMLSelectElement;
      if (selectElement) {
        clearInterval(checkSelect);
        selectElement.value = code === "ar" ? "" : code;
        selectElement.dispatchEvent(new Event("change"));
      }
    }, 100);
    // clear after 2 seconds if not found
    setTimeout(() => clearInterval(checkSelect), 2000);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-secondary bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
      >
        <Globe className="w-4 h-4 text-primary" />
        <span className="hidden md:inline-block">{LANGUAGES.find(l => l.code === currentLang)?.label}</span>
        <ChevronDown className="w-3 h-3 text-gray-500" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 md:right-0 md:left-auto mt-2 w-40 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full text-right px-4 py-2 text-sm hover:bg-primary/5 hover:text-primary transition-colors ${currentLang === lang.code ? 'font-bold text-primary bg-primary/5' : 'text-gray-700 font-medium'}`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}