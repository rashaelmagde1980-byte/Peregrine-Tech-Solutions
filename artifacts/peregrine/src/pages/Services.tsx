import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { CheckCircle2, ShieldCheck, Zap, Cog, Brain, LineChart } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "tic-solution",
      title: "حلول تقنية (Tic Solution)",
      icon: Zap,
      desc: "تقنية حلول متكاملة ومبتكرة تخدم الشركات، مصممة بأعلى معايير الجودة لتواكب تسارع المستقبل. نحن نبني البنية التحتية الرقمية القوية التي تمكنك من المنافسة.",
      features: ["تطوير البرمجيات المخصصة", "تكامل الأنظمة", "الحوسبة السحابية", "تحديث الأنظمة القديمة"]
    },
    {
      id: "business-management",
      title: "إدارة الأعمال (Business Management)",
      icon: LineChart,
      desc: "حلول شاملة لإدارة وتطوير الأعمال، تمنحك السيطرة الكاملة والرؤية الواضحة لنمو مؤسستك. أنظمة ERP متقدمة تربط جميع إدارات الشركة في منصة واحدة.",
      features: ["أنظمة تخطيط الموارد (ERP)", "إدارة علاقات العملاء (CRM)", "أدوات تحليل الأداء", "أتمتة سير العمل"]
    },
    {
      id: "problem-solving",
      title: "حل المشكلات (Problem Solving)",
      icon: Brain,
      desc: "حلول ذكية وسريعة لأصعب التحديات. نعتمد على التحليل الدقيق للبيانات لابتكار طرق غير تقليدية لحل عنق الزجاجة في العمليات التشغيلية.",
      features: ["الاستشارات التقنية", "تحليل البيانات المعقدة", "هندسة العمليات العكسية", "إدارة الأزمات التقنية"]
    },
    {
      id: "cybersecurity",
      title: "الحماية الاستباقية",
      icon: ShieldCheck,
      desc: "لا ننتظر حدوث المشكلة لنعالجها. نوفر طبقات حماية متعددة تضمن سلامة بياناتك وتمنع الاختراقات قبل حدوثها.",
      features: ["اختبار الاختراق", "مراقبة الأنظمة 24/7", "تشفير البيانات", "التوافق مع المعايير الأمنية"]
    },
    {
      id: "maintenance",
      title: "التشغيل والصيانة",
      icon: Cog,
      desc: "دعم فني مستمر لضمان استمرارية الأعمال بكفاءة عالية وبدون توقف مفاجئ.",
      features: ["عقود صيانة سنوية", "دعم فني فوري", "تحديثات دورية", "نسخ احتياطي آمن"]
    }
  ];

  return (
    <PageWrapper>
      {/* Header */}
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent bg-[length:20px_20px]" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">خدماتنا المبتكرة</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            مجموعة متكاملة من الخدمات التقنية المصممة خصيصاً لدفع عجلة النمو والابتكار في مؤسستك.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, idx) => (
              <div key={service.id} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2">
                  <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 aspect-video flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary/5 transform scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
                    <service.icon className="w-32 h-32 text-primary relative z-10" strokeWidth={1} />
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 space-y-6">
                  <h2 className="text-3xl font-bold text-secondary">{service.title}</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6">
                    <Link href="/contact" className="inline-flex font-bold text-primary hover:text-secondary transition-colors items-center gap-2">
                      اطلب هذه الخدمة &larr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}