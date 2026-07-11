import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Phone, Mail, MapPin, Facebook, Instagram, Send } from "lucide-react";

export default function Contact() {
  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">تواصل معنا</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            فريقنا جاهز للاستماع إليك ومناقشة كيف يمكننا مساعدة أعمالك على التحليق كالصقر.
          </p>
        </div>
      </div>

      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-secondary mb-8">معلومات التواصل</h2>
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                
                <a href="tel:01558387387" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">رقم الهاتف</h4>
                    <p className="text-xl font-bold text-secondary group-hover:text-primary transition-colors" dir="ltr">0155 838 7387</p>
                  </div>
                </a>

                <a href="mailto:peregrinetechsolutions@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">البريد الإلكتروني</h4>
                    <p className="text-lg font-bold text-secondary group-hover:text-primary transition-colors truncate max-w-[200px] sm:max-w-full">
                      peregrinetechsolutions@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">المقر الرئيسي</h4>
                    <p className="text-lg font-bold text-secondary">القاهرة، جمهورية مصر العربية</p>
                  </div>
                </div>

              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-secondary mb-4">تابعنا على المنصات الاجتماعية</h3>
                <div className="flex items-center gap-4">
                  <a href="https://www.facebook.com/share/1JkaGyC6AK/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#1877F2]/10 text-[#1877F2] px-6 py-3 rounded-xl hover:bg-[#1877F2] hover:text-white transition-colors font-bold">
                    <Facebook className="w-5 h-5" /> فيسبوك
                  </a>
                  <a href="https://www.instagram.com/peregrine_tech_solutions?igsh=MTA4MDV3eTcxYzVlbA==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#E4405F]/10 text-[#E4405F] px-6 py-3 rounded-xl hover:bg-[#E4405F] hover:text-white transition-colors font-bold">
                    <Instagram className="w-5 h-5" /> انستجرام
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-secondary mb-6">أرسل لنا رسالة</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">الاسم بالكامل</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="أدخل اسمك" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="أدخل بريدك الإلكتروني" dir="ltr" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
                  <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="أدخل رقم الهاتف" dir="ltr" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">رسالتك</label>
                  <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none" placeholder="كيف يمكننا مساعدتك؟"></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
                  إرسال الرسالة <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}