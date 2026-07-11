import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import heroTechImg from "@assets/generated_images/hero-tech.jpg";

export default function Partners() {
  const partners = Array.from({ length: 12 }).map((_, i) => `تحالف ${i + 1}`);

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">تحالفات القوة</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
            في بيريجرين، لا نبرم عقوداً، بل نبني تحالفات لا تُقهر. ندمج طاقاتنا مع عمالقة السوق لابتكار قوى تقنية ضاربة.
          </p>
        </div>
      </div>

      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {partners.map((partner, idx) => (
              <div 
                key={idx} 
                className="bg-white border-2 border-gray-100 h-40 rounded-3xl flex items-center justify-center grayscale hover:grayscale-0 hover:border-primary hover:shadow-2xl transition-all duration-500 cursor-pointer group"
              >
                <span className="font-black text-gray-400 text-2xl group-hover:text-primary transition-colors">{partner}</span>
              </div>
            ))}
          </div>

          <div 
            className="mt-32 rounded-[3rem] p-16 text-center text-white relative overflow-hidden bg-primary shadow-2xl"
          >
            <div className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url(${heroTechImg})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">كن قوة ضاربة في تحالفنا</h2>
              <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto font-medium leading-relaxed">
                نبحث عن الرواد، المبتكرين، والمتمردين على المألوف. انضم لشبكة تحالفات بيريجرين وضاعف من هيمنتك في السوق الرقمي.
              </p>
              <Link href="/contact" className="inline-block bg-white text-secondary font-black text-xl px-12 py-5 rounded-2xl hover:bg-accent hover:text-secondary hover:scale-105 transition-all shadow-xl">
                ابدأ التحالف الاستراتيجي
              </Link>
            </div>
          </div>

        </div>
      </div>
    </PageWrapper>
  );
}