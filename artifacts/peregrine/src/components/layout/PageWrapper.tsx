import React from "react";
import { motion } from "framer-motion";

export const PageWrapper = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`min-h-[100dvh] bg-white flex flex-col ${className}`}
    >
      {children}
    </motion.main>
  );
};