import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppWidget() {
  return (
    <a 
      href="https://wa.me/201558387387" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="تواصل معنا عبر واتساب"
    >
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-30 group-hover:opacity-60 transition-opacity"></div>
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
        className="relative bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white rounded-full p-4 shadow-2xl flex items-center gap-3 overflow-hidden border border-white/20"
      >
        <FaWhatsapp className="w-7 h-7" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[120px] transition-all duration-500 ease-out font-bold text-sm">
          تواصل واتساب
        </span>
        <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-[#128C7E] rounded-full animate-pulse"></div>
      </motion.div>
    </a>
  );
}