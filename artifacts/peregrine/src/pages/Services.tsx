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
      desc: "نخلق تكنولوجيا ترعب منافسيك. نبني البنية التحتية الرقمية القوية التي تمكنك من السيطرة التامة على أدوات اللعبة.",
      features: ["هندسة برمجيات مخصصة", "تكامل أنظمة عنيف", "بنية سحابية لا تسقط", "تحديث جذري للأنظمة القديمة"]
    },
    {
      id: "business-management",
      title: "إدارة الأعمال (Business Management)",
      icon: LineChart,
      desc: "أنظمة إدارة لا ترحم العشوائية. حلول شاملة لإدارة وتطوير الأعمال تمنحك الرؤية الثاقبة والسيطرة المطلقة.",
      features: ["أنظمة ERP تخترق الفوضى", "CRM يسيطر على عملائك", "تحليلات أداء بلا رحمة", "أتمتة تسحق الروتين"]
    },
    {
      id: "problem-solving",
      title: "حل المشكلات (Problem Solving)",
      icon: Brain,
      desc: "نحطم العوائق. حلول ذكية وسريعة نعتمد فيها على التحليل الدقيق لابتكار طرق استراتيجية لحل أعقد الأزمات.",
      features: ["استشارات تكسر الحواجز", "هندسة عكسية للعمليات", "تحليل أزمات فوري", "إصلاح جذري للاختناقات"]
    },
    {
      id: "cybersecurity",
      title: "أمن سيبراني صارم",
      icon: ShieldCheck,
      desc: "حصون رقمية هجومية، لا ننتظر الاختراق بل نبيده قبل أن يولد. طبقات حماية فولاذية لبياناتك الثمينة.",
      features: ["هجمات اختراق أخلاقية", "مراقبة مسلحة 24/7", "تشفير عسكري", "تأمين بنية تحتية شامل"]
    },
    {
      id: "maintenance",
      title: "التشغيل والصيانة",
      icon: Cog,
      desc: "دعم فني لا ينام. نضمن استمرارية أعمالك بقوة وفعالية لتستمر في حصد النتائج بدون ثانية توقف.",
      features: ["دعم פني فوري وحاسم", "صيانة وقائية حادة", "ترقيات أنظمة فورية", "نسخ احتياطي مضاد للكوارث"]
    }
  ];

  return (
    <PageWrapper>
      {/* Header */}
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent bg-[length:20px_20px]" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">خدمات لا تقبل المساومة</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
            نحن لا نقدم خدمات عادية. نحن نمدك بالترسانة التقنية اللازمة لاكتساح مجالك بقوة صقر البيريجرين.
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
                  <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 aspect-video flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary/5 transform scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
                    <service.icon className="w-32 h-32 text-primary relative z-10 drop-shadow-sm group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 space-y-6">
                  <h2 className="text-4xl font-black text-secondary tracking-tight">{service.title}</h2>
                  <p className="text-xl text-gray-600 leading-relaxed font-medium">
                    {service.desc}
                  </p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                        <span className="text-gray-800 font-bold text-lg">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6">
                    <Link href="/contact" className="inline-flex font-black text-primary hover:text-secondary text-lg transition-colors items-center gap-2">
                      احصل على هذه القوة &larr;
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