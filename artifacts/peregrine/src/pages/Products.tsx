import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Package, Smartphone, Monitor, Database } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  const products = [
    {
      title: "Peregrine ERP",
      category: "نظام إدارة موارد",
      icon: Database,
      desc: "وحش الإدارة المركزي. نظام متكامل يبتلع التعقيد الإداري والمحاسبي ليمنحك شاشة قيادة واحدة للسيطرة على شركتك.",
      tags: ["سحابي لا يسقط", "قوة تعدد الشركات", "تقارير صارمة"]
    },
    {
      title: "EduCore",
      category: "نظام إدارة تعليم",
      icon: Monitor,
      desc: "نظام يكسر جدران الفصول التقليدية. منصة تعليمية متطورة تراقب، تحلل، وتدفع الطلاب للمعرفة بشراسة.",
      tags: ["منظومة تفاعلية", "فصول لا حدود لها", "تطبيقات جوال رائدة"]
    },
    {
      title: "HealthConnect",
      category: "إدارة رعاية صحية",
      icon: Package,
      desc: "عصب المستشفيات الحديثة. ملف طبي خارق يربط الأطباء والمرضى والمختبرات في جزء من الثانية لقرارات تنقذ الحيوات.",
      tags: ["سجل صحي مشفر", "حجز ذكي", "أتمتة الروشتات"]
    },
    {
      title: "Peregrine POS",
      category: "نقاط بيع",
      icon: Smartphone,
      desc: "نقطة بيع لا تتوقف ولا ترحم الطوابير. سريع كالبرق، يعمل بدون إنترنت ويهاجم السحابة لحظة الاتصال.",
      tags: ["قوة الأوفلاين", "فواتير رادعة", "تزامن لحظي"]
    }
  ];

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">منتجات لا تقبل الهزيمة</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
            برمجيات هجومية جاهزة لاقتحام السوق. بنيناها بأقوى المعايير العالمية لتكون أسلحتك في ميدان الأعمال.
          </p>
        </div>
      </div>

      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, idx) => (
              <div key={idx} className="border-2 border-gray-100 rounded-[2rem] p-10 hover:shadow-2xl transition-all group bg-gray-50/50 hover:bg-white hover:border-primary">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-20 h-20 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <product.icon className="w-10 h-10" />
                  </div>
                  <span className="bg-secondary text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="text-3xl font-black text-secondary mb-4 tracking-tight">{product.title}</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium min-h-[5rem]">
                  {product.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-10">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-sm text-primary bg-primary/5 px-3 py-1.5 rounded-lg font-bold border border-primary/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link href="/contact" className="inline-flex w-full justify-center items-center gap-2 bg-white border-2 border-gray-200 text-secondary px-6 py-4 rounded-xl font-black text-lg hover:bg-primary hover:text-white hover:border-primary transition-colors shadow-sm group-hover:shadow-md">
                  تسليح مؤسستك الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}