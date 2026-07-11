import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";

export default function Partners() {
  // Placeholder array for partners. In a real app, these would be logos.
  const partners = Array.from({ length: 12 }).map((_, i) => `شريك استراتيجي ${i + 1}`);

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">شركاء النجاح</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            نؤمن بقوة الشراكات لبناء منظومة تقنية متكاملة. نتعاون مع أفضل المؤسسات لنقدم لك الأفضل.
          </p>
        </div>
      </div>

      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {partners.map((partner, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-gray-100 h-32 rounded-2xl flex items-center justify-center grayscale hover:grayscale-0 hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                {/* Fallback to text if no image */}
                <span className="font-bold text-gray-400 text-lg">{partner}</span>
              </div>
            ))}
          </div>

          <div className="mt-24 bg-primary rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/attached_assets/generated_images/hero-tech.jpg')] opacity-10 bg-cover bg-center mix-blend-overlay" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">كن أحد شركائنا</h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                نحن نبحث دائماً عن فرص للتعاون مع مزودي التكنولوجيا والخدمات لتقديم قيمة مضافة لعملائنا.
              </p>
              <Link href="/contact" className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-xl hover:scale-105 transition-transform">
                تواصل معنا للشراكة
              </Link>
            </div>
          </div>

        </div>
      </div>
    </PageWrapper>
  );
}