import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Link } from "wouter";
import { CheckCircle2, ShieldCheck, Zap, Cog, Brain, LineChart, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import bgServicesImg from "@assets/generated_images/bg-services.jpg";

export default function Services() {
  const services = [
    {
      id: "tic-solution",
      title: "تطوير البرمجيات המخصصة",
      icon: Zap,
      desc: "نترجم تعقيدات عملك إلى أنظمة برمجية سلسة. نبني تطبيقات ويب وموبايل مخصصة بالكامل باستخدام بنى سحابية قوية، لضمان عدم توقف الخدمة أياً كان حجم الضغط.",
      features: ["هندسة تطبيقات نظيفة وقابلة للتطوير", "تكامل آمن عبر واجهات برمجية (APIs)", "استضافة سحابية عالية الاستقرار", "تحديث شامل للأنظمة المتهالكة"]
    },
    {
      id: "business-management",
      title: "أتمتة وإدارة الموارد (ERP & CRM)",
      icon: LineChart,
      desc: "نوقف النزيف المالي والتشغيلي بإدخال أنظمة ERP صارمة. اربط مستودعاتك بمحاسبتك وفرق مبيعاتك في منصة مركزية واحدة لا تقبل التلاعب أو التأخير.",
      features: ["أنظمة تخطيط موارد (ERP) مخصصة", "منصات إدارة عملاء (CRM) ذكية", "تقارير مالية وتشغيلية لحظية", "أتمتة دورات الموافقات الإدارية"]
    },
    {
      id: "problem-solving",
      title: "الاستشارات وحل الاختناقات",
      icon: Brain,
      desc: "إذا كانت مؤسستك تعاني من بطء في سير العمليات بسبب قيود تقنية، فإن فريقنا يقوم بتحليل المشكلة هندسياً، ويفكك العمليات المعقدة لبناء مسار تقني مباشر وفعال.",
      features: ["تقييم شامل للبنية التحتية", "إعادة هندسة العمليات التشغيلية", "حلول فورية للأزمات البرمجية", "تحسين قواعد البيانات البطيئة"]
    },
    {
      id: "cybersecurity",
      title: "الأمن السيبراني المؤسسي",
      icon: ShieldCheck,
      desc: "بيانات عملائك ليست للعبث. نوفر دروعاً برمجية قوية، ونقوم بعمليات فحص دورية للثغرات لنضمن أن أنظمتك مغلقة تماماً أمام أي محاولات اختراق خارجية.",
      features: ["اختبارات اختراق دقيقة للأنظمة", "مراقبة مسلحة للشبكات 24/7", "تشفير بيانات بمعايير عالمية", "تدريب الفرق على الوعي الأمني"]
    },
    {
      id: "maintenance",
      title: "التشغيل والدعم المستمر",
      icon: Cog,
      desc: "نحن لا نسلمك النظام ونغادر. نوفر عقود صيانة ودعم فني تضمن عمل خوادمك وبرمجياتك بأعلى كفاءة، وتطبيق التحديثات اللازمة قبل أن تطلبها.",
      features: ["دعم فني هندسي مباشر", "صيانة وقائية دورية", "ترقيات برمجية فورية", "نسخ احتياطي واسترداد للكوارث"]
    }
  ];

  return (
    <PageWrapper>
      {/* Header */}
      <div className="relative py-32 overflow-hidden text-white">
        <ParallaxBg 
          src={bgServicesImg} 
          opacity={0.5} 
          overlay="bg-secondary/95 mix-blend-multiply" 
        />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-glow">خدمات هندسية رصينة.</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium leading-relaxed">
              نحن نوفر لشركتك الترسانة التقنية الدقيقة التي تحتاجها للعمل باستقرار، وتوسيع نطاق أعمالك دون قلق من البنية التحتية.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services List */}
      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, idx) => (
              <motion.div 
                key={service.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:border-primary/20 transition-all group"
              >
                <div className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-start`}>
                  <div className="w-full lg:w-1/3 flex flex-col items-start gap-6">
                    <div className="w-24 h-24 bg-primary/5 text-primary rounded-3xl flex items-center justify-center relative overflow-hidden group-hover:bg-primary group-hover:text-white transition-colors duration-500 shadow-inner">
                      <service.icon className="w-12 h-12 relative z-10" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-3xl font-black text-secondary tracking-tight leading-tight">{service.title}</h2>
                  </div>
                  
                  <div className="w-full lg:w-2/3 space-y-8">
                    <p className="text-xl text-gray-600 leading-relaxed font-medium">
                      {service.desc}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                          <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                          <span className="text-gray-800 font-bold">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <Link href="/contact" className="inline-flex font-bold text-primary hover:text-secondary text-lg transition-colors items-center gap-2 px-6 py-3 bg-primary/5 rounded-xl hover:bg-primary/10">
                        اطلب تقييماً لهذه الخدمة <ArrowLeft className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}