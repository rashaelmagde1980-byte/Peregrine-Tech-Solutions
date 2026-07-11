import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Target, Eye, Flag } from "lucide-react";

export default function About() {
  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">من نحن</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              بيريجرين (Peregrine) ليست مجرد شركة تقنية، بل هي شريكك الاستراتيجي في رحلة التحول الرقمي. استلهمنا اسمنا من صقر البيريجرين لنمثل السرعة، الدقة، والتركيز العالي.
            </p>
          </div>
        </div>
      </div>

      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="/attached_assets/generated_images/about-falcon.jpg" 
                alt="Peregrine Falcon Symbol" 
                className="rounded-3xl shadow-2xl"
              />
            </div>
            
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-secondary mb-4 flex items-center gap-3">
                  <Target className="w-8 h-8 text-primary" />
                  مهمتنا
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  تمكين الشركات والمؤسسات من تحقيق أقصى إمكانياتها من خلال توفير حلول تقنية ذكية، موثوقة، ومبتكرة. نحن نزيل التعقيد التكنولوجي لتركز أنت على نمو أعمالك.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-secondary mb-4 flex items-center gap-3">
                  <Eye className="w-8 h-8 text-primary" />
                  رؤيتنا
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  أن نكون الخيار الأول والمنصة الرائدة لحلول الأعمال التقنية في الشرق الأوسط، وأن نساهم في بناء مستقبل رقمي أكثر ذكاءً وكفاءة.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-secondary mb-4 flex items-center gap-3">
                  <Flag className="w-8 h-8 text-primary" />
                  قيمنا
                </h2>
                <ul className="grid grid-cols-2 gap-4">
                  {["الابتكار المستمر", "الجودة والدقة", "الشفافية المطلقة", "السرعة في الإنجاز", "التركيز على العميل", "الأمان والثقة"].map((value, idx) => (
                    <li key={idx} className="bg-gray-50 p-4 rounded-xl font-bold text-secondary text-center border border-gray-100">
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