import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Phone, Mail, MapPin, Facebook, Instagram, Send } from "lucide-react";
import { motion } from "framer-motion";
import bgContactImg from "@assets/generated_images/bg-contact.jpg";

export default function Contact() {
  return (
    <PageWrapper>
      <div className="relative py-32 overflow-hidden text-white">
        <ParallaxBg 
          src={bgContactImg} 
          opacity={0.5} 
          overlay="bg-secondary/95 mix-blend-multiply" 
          intensity={10}
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-glow">لنتحدث بلغة النتائج.</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto font-medium leading-relaxed">
              كل مشروع تقني ناجح بدأ بمحادثة صريحة حول التحديات الحقيقية. سواء كنت تبحث عن استشارة سريعة لتأمين بياناتك، أو فريق هندسي متكامل لإعادة بناء أنظمتك، نحن هنا للاستماع وتقديم حلول موثوقة.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-32 bg-gray-50 relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-10">
              <h2 className="text-4xl font-black text-secondary mb-10">تواصل مع خبرائنا</h2>
              
              <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 space-y-10 hover:border-primary/20 transition-colors">
                
                <a href="tel:01558387387" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">الخط المباشر</h4>
                    <p className="text-2xl font-black text-secondary group-hover:text-primary transition-colors" dir="ltr">0155 838 7387</p>
                  </div>
                </a>

                <a href="mailto:peregrinetechsolutions@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">البريد الإلكتروني للتقييم</h4>
                    <p className="text-lg font-black text-secondary group-hover:text-primary transition-colors truncate max-w-[200px] sm:max-w-full">
                      peregrinetechsolutions@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">المركز الهندسي الرئيسي</h4>
                    <p className="text-xl font-black text-secondary">القاهرة، جمهورية مصر العربية</p>
                  </div>
                </div>

              </div>

              <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                <h3 className="text-xl font-black text-secondary mb-6">منصاتنا الاجتماعية</h3>
                <div className="flex items-center gap-4">
                  <a href="https://www.facebook.com/share/1JkaGyC6AK/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-[#1877F2]/5 text-[#1877F2] py-4 rounded-xl hover:bg-[#1877F2] hover:text-white transition-all font-bold text-lg border border-[#1877F2]/10 hover:shadow-md">
                    <Facebook className="w-6 h-6" /> فيسبوك
                  </a>
                  <a href="https://www.instagram.com/peregrine_tech_solutions?igsh=MTA4MDV3eTcxYzVlbA==" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-[#E4405F]/5 text-[#E4405F] py-4 rounded-xl hover:bg-[#E4405F] hover:text-white transition-all font-bold text-lg border border-[#E4405F]/10 hover:shadow-md">
                    <Instagram className="w-6 h-6" /> انستجرام
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-10 lg:p-14 rounded-[2.5rem] shadow-[0_20px_60px_rgb(0,0,0,0.08)] border border-gray-100 relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-primary to-accent" />
                <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
                
                <h2 className="text-3xl font-black text-secondary mb-10 relative z-10">صف لنا طبيعة التحدي التقني</h2>
                
                <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">اسم المسؤول أو المؤسسة</label>
                      <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-lg hover:border-gray-300" placeholder="أدخل هويتك الرسمية" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">رقم الهاتف للتواصل المباشر</label>
                      <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-lg hover:border-gray-300" placeholder="أدخل رقم الهاتف" dir="ltr" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">البريد الإلكتروني المعتمد</label>
                    <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-lg hover:border-gray-300" placeholder="أدخل بريدك الإلكتروني" dir="ltr" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">تفاصيل المشكلة أو المشروع (اختياري لكن مفضل)</label>
                    <textarea rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none font-medium text-lg hover:border-gray-300" placeholder="اشرح باختصار الأنظمة التي تستخدمها حالياً أو التطوير الذي تطمح إليه..."></textarea>
                  </div>
                  
                  <button type="submit" className="w-full bg-secondary hover:bg-primary text-white font-black py-5 text-xl rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                    طلب مراجعة هندسية <Send className="w-6 h-6" />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}