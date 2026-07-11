import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Package, Smartphone, Monitor, Database, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  const products = [
    {
      title: "Peregrine ERP",
      category: "نظام إدارة موارد",
      icon: Database,
      desc: "نظام متكامل لإدارة الشركات يغطي الموارد البشرية، المحاسبة، المبيعات، وإدارة المخزون بواجهة استخدام عصرية ومبسطة.",
      tags: ["سحابي", "متعدد الشركات", "تقارير ذكية"]
    },
    {
      title: "EduCore",
      category: "نظام إدارة تعليم",
      icon: Monitor,
      desc: "منصة تعليمية متطورة للمدارس والجامعات تتيح إدارة المناهج، الفصول الافتراضية، ومتابعة أداء الطلاب بدقة.",
      tags: ["تفاعلي", "فصول افتراضية", "تطبيق جوال"]
    },
    {
      title: "HealthConnect",
      category: "إدارة رعاية صحية",
      icon: Package,
      desc: "ملف طبي إلكتروني موحد يربط الأطباء، المرضى، الصيدليات، والمختبرات لتسريع تقديم الرعاية الصحية.",
      tags: ["سجل صحي", "حجز مواعيد", "روشتة إلكترونية"]
    },
    {
      title: "Peregrine POS",
      category: "نقاط بيع",
      icon: Smartphone,
      desc: "نظام نقاط بيع سريع وسهل يدعم العمل بدون إنترنت ويتزامن تلقائياً مع السحابة عند الاتصال.",
      tags: ["أوفلاين/أونلاين", "فواتير إلكترونية", "دعم الأجهزة المتعددة"]
    }
  ];

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">منتجاتنا</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            برمجيات جاهزة وقابلة للتخصيص صُممت خصيصاً لتلبية احتياجات السوق المحلي بأعلى المعايير العالمية.
          </p>
        </div>
      </div>

      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, idx) => (
              <div key={idx} className="border border-gray-100 rounded-3xl p-8 hover:shadow-2xl transition-all group bg-gray-50/50 hover:bg-white hover:border-primary/20">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                    <product.icon className="w-8 h-8" />
                  </div>
                  <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-bold">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-secondary mb-3">{product.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed h-20">
                  {product.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-sm text-primary bg-primary/5 px-3 py-1 rounded-lg font-medium border border-primary/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link href="/contact" className="inline-flex w-full justify-center items-center gap-2 bg-white border border-gray-200 text-secondary px-6 py-3 rounded-xl font-bold hover:bg-primary hover:text-white hover:border-primary transition-colors">
                  طلب عرض توضيحي
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}