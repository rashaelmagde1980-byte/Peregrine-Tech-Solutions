import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Link } from "wouter";
import { Zap, LineChart, Brain, ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import bgWhatWeDoImg from "@assets/generated_images/bg-whatwedo.jpg";

export default function WhatWeDo() {
  const offerings = [
    {
      id: "tic-solution",
      title: "الحلول التقنية المخصصة (Tic Solutions)",
      subtitle: "بنية تحتية رقمية تتحمل التوسع",
      icon: Zap,
      desc: "البرمجيات الجاهزة قد تحل مشكلة مؤقتة، لكنها لا تبني أساساً قوياً للمستقبل. في بيريجرين، نحن نصمم بنية تحتية رقمية وتطبيقات مخصصة تندمج بالكامل مع طريقة عملك الحقيقية، لتتحمل ضغط التوسع وزيادة المستخدمين دون أي انهيارات في الأداء أو استهلاك زائد للموارد.",
      benefits: ["بنية تحتية مستقرة لا تعرف التعطل", "تكامل برمجي يزيل العوائق بين إداراتك", "تطبيقات مؤسسية مصممة لأعباء العمل الثقيلة"]
    },
    {
      id: "business-management",
      title: "إدارة الموارد والعمليات (Management)",
      subtitle: "بيانات حية بدلاً من التخمين الإداري",
      icon: LineChart,
      desc: "عندما تنمو مؤسستك، تصبح الإدارة الورقية أو الأنظمة المتفرقة عبئاً قاتلاً يبتلع الأرباح. نوفر لك أنظمة ERP متقدمة تحول العشوائية الإدارية إلى بيانات دقيقة لحظية. اربط مبيعاتك، بمخازنك، وحساباتك لتعرف بالضبط أين تذهب أموالك وكيف يعمل فريقك في هذه اللحظة.",
      benefits: ["لوحات تحكم مالية دقيقة غير قابلة للتلاعب", "أتمتة صارمة تسحق الروتين الإداري المكرر", "تتبع شامل لحركة المخزون والمبيعات"]
    },
    {
      id: "problem-solving",
      title: "هندسة الحلول للأزمات (Problem Solving)",
      subtitle: "تدخل سريع لكسر الاختناقات التشغيلية",
      icon: Brain,
      desc: "تواجه اختناقاً في سير العمل أو نظاماً برمجياً موروثاً يرفض التحديث ويهدد استقرارك؟ نحن نتدخل كفريق هندسي متخصص. نقوم بتفكيك المشكلة من الجذور، وتحليل تدفق البيانات، ثم تقديم وبناء حل برمجي فوري يعيد عملياتك للعمل بسلاسة وكفاءة أعلى مما كانت عليه.",
      benefits: ["تحليل جذري يهدم أصل المشكلة البرمجية", "تحديث وتأمين الأنظمة المتقادمة بشكل آمن", "سرعة استجابة تقضي على فترات تعطل العمل"]
    }
  ];

  return (
    <PageWrapper>
      <div className="relative py-32 overflow-hidden text-white min-h-[60vh] flex items-center">
        <ParallaxBg 
          src={bgWhatWeDoImg} 
          opacity={0.4} 
          overlay="bg-gradient-to-b from-secondary via-secondary/90 to-secondary" 
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight text-glow">مهمتنا واضحة ومباشرة.</h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto font-medium leading-relaxed">
              نحن نعمل كذراع هندسي واستشاري لشركتك. نقدم ثلاثة محاور استراتيجية صُممت لإنهاء الفوضى التشغيلية وبناء أنظمة مستدامة تدعم نموك الفعلي.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Subtle Background Elements */}
        <div className="absolute top-40 left-0 w-full h-[800px] bg-white transform -skew-y-3 z-0 shadow-[0_0_50px_rgba(0,0,0,0.02)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="space-y-24 md:space-y-32">
            {offerings.map((offering, idx) => (
              <motion.div 
                key={offering.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col md:flex-row gap-12 lg:gap-20 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2">
                  <div className="bg-white border border-gray-100 shadow-[0_20px_60px_rgb(0,0,0,0.05)] rounded-[3rem] p-12 aspect-square flex flex-col justify-center relative overflow-hidden group hover:border-primary/30 transition-colors duration-500">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                    <offering.icon className="w-20 h-20 text-primary mb-8 drop-shadow-md" strokeWidth={1.5} />
                    <h3 className="text-4xl font-black text-secondary mb-4 leading-tight">{offering.title}</h3>
                    <p className="text-primary font-bold text-xl mb-0 tracking-wide">{offering.subtitle}</p>
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 space-y-8">
                  <p className="text-xl text-gray-600 leading-relaxed font-medium">
                    {offering.desc}
                  </p>
                  
                  <div className="space-y-4">
                    {offering.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-4 bg-white border border-gray-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-6 h-6 text-primary" />
                        </div>
                        <span className="font-bold text-gray-800 text-lg">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Link href="/contact" className="inline-flex items-center gap-3 bg-secondary hover:bg-primary text-white px-8 py-4 rounded-2xl font-bold transition-all hover:-translate-y-1 shadow-lg">
                      ابدأ التنفيذ الآن <ArrowLeft className="w-5 h-5" />
                    </Link>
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