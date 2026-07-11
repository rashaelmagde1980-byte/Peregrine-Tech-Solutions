import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Target, Eye, Flag } from "lucide-react";
import aboutFalconImg from "@assets/generated_images/about-falcon.jpg";

export default function About() {
  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">من نحن</h1>
            <p className="text-2xl text-gray-300 leading-relaxed font-medium">
              بيريجرين (Peregrine) ليست مجرد شركة تقنية أخرى، نحن قوة التحول الراديكالي. كصقر البيريجرين المنقض بسرعة لا تُرى، نحن نقطع التعقيد التكنولوجي لنمنحك الصدارة.
            </p>
          </div>
        </div>
      </div>

      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] transform rotate-3" />
              <img 
                src={aboutFalconImg} 
                alt="Peregrine Falcon Symbol" 
                className="rounded-[2.5rem] shadow-2xl relative z-10 w-full object-cover"
              />
            </div>
            
            <div className="space-y-16">
              <div>
                <h2 className="text-4xl font-black text-secondary mb-6 flex items-center gap-4">
                  <Target className="w-10 h-10 text-primary" />
                  مهمتنا الهجومية
                </h2>
                <p className="text-gray-600 text-xl leading-relaxed font-medium">
                  تمكين القادة وصناع القرار بأسلحة تقنية لا تُقهر. نحن نسحق التعقيد ونبني أنظمة شديدة الذكاء لتستطيع أنت التركيز على التوسع السريع وسحق المنافسين.
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-secondary mb-6 flex items-center gap-4">
                  <Eye className="w-10 h-10 text-primary" />
                  رؤية الهيمنة
                </h2>
                <p className="text-gray-600 text-xl leading-relaxed font-medium">
                  أن نكون القبضة التقنية الأقوى في الشرق الأوسط، والمحرك الأساسي خلف كل مؤسسة ترفض البقاء في الظل. نحن نصنع المستقبل، ولا نكتفي بمراقبته.
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-secondary mb-6 flex items-center gap-4">
                  <Flag className="w-10 h-10 text-primary" />
                  مبادئنا الصارمة
                </h2>
                <ul className="grid grid-cols-2 gap-4">
                  {[
                    "ابتكار راديكالي", 
                    "دقة قتالية", 
                    "شفافية مطلقة", 
                    "سرعة انقضاض", 
                    "هوس بالنتائج", 
                    "أمان فولاذي"
                  ].map((value, idx) => (
                    <li key={idx} className="bg-gray-50 p-5 rounded-2xl font-black text-secondary text-lg text-center border-2 border-gray-100 hover:border-primary hover:text-primary transition-colors cursor-default">
                      {value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}