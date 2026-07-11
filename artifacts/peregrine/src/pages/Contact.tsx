import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Phone, Mail, MapPin, Facebook, Instagram, Send } from "lucide-react";

export default function Contact() {
  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">اقدح شرارة التغيير</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
            لا تتردد. فريق المهندسين والخبراء لدينا في أتم الاستعداد لتحويل رؤيتك إلى سلاح تقني يكتسح السوق. تواصل معنا الآن.
          </p>
        </div>
      </div>

      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-secondary mb-8">خطوط الاتصال المباشرة</h2>
              
              <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
                
                <a href="tel:01558387387" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all scale-100 group-hover:scale-110">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">الخط الساخن</h4>
                    <p className="text-2xl font-black text-secondary group-hover:text-primary transition-colors" dir="ltr">0155 838 7387</p>
                  </div>
                </a>

                <a href="mailto:peregrinetechsolutions@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all scale-100 group-hover:scale-110">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">البريد الإلكتروني للإدارة</h4>
                    <p className="text-lg font-black text-secondary group-hover:text-primary transition-colors truncate max-w-[200px] sm:max-w-full">
                      peregrinetechsolutions@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">مركز القيادة الرئيسي</h4>
                    <p className="text-xl font-black text-secondary">القاهرة، جمهورية مصر العربية</p>
                  </div>
                </div>

              </div>

              <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
                <h3 className="text-xl font-black text-secondary mb-6">شبكة التأثير الاجتماعي</h3>
                <div className="flex items-center gap-4">
                  <a href="https://www.facebook.com/share/1JkaGyC6AK/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#1877F2]/10 text-[#1877F2] px-8 py-4 rounded-xl hover:bg-[#1877F2] hover:text-white transition-all font-bold text-lg">
                    <Facebook className="w-6 h-6" /> فيسبوك
                  </a>
                  <a href="https://www.instagram.com/peregrine_tech_solutions?igsh=MTA4MDV3eTcxYzVlbA==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#E4405F]/10 text-[#E4405F] px-8 py-4 rounded-xl hover:bg-[#E4405F] hover:text-white transition-all font-bold text-lg">
                    <Instagram className="w-6 h-6" /> انستجرام
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-10 lg:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-primary to-accent" />
              <h2 className="text-3xl font-black text-secondary mb-8">إشارة البدء</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">اسمك أو اسم المؤسسة</label>
                  <input type="text" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-4 focus:outline-none focus:ring-0 focus:border-primary transition-all font-medium text-lg" placeholder="أدخل هويتك" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني المعتمد</label>
                  <input type="email" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-4 focus:outline-none focus:ring-0 focus:border-primary transition-all font-medium text-lg" placeholder="أدخل بريدك الإلكتروني" dir="ltr" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">رقم هاتف الطوارئ/العمل</label>
                  <input type="tel" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-4 focus:outline-none focus:ring-0 focus:border-primary transition-all font-medium text-lg" placeholder="أدخل رقم الهاتف" dir="ltr" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">كيف نستطيع تغيير واقعك؟</label>
                  <textarea rows={5} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-4 focus:outline-none focus:ring-0 focus:border-primary transition-all resize-none font-medium text-lg" placeholder="اكتب تفاصيل احتياجاتك..."></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white font-black py-5 text-xl rounded-xl flex items-center justify-center gap-3 hover:bg-secondary transition-colors shadow-xl hover:shadow-2xl">
                  إرسال الاستغاثة التقنية <Send className="w-6 h-6" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}