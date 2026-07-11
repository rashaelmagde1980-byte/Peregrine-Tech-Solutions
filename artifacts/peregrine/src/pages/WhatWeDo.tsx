import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { Zap, LineChart, Brain, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatWeDo() {
  const offerings = [
    {
      id: "tic-solution",
      title: "حلول تقنية (Tic Solution)",
      subtitle: "بنية تحتية رقمية تتحدى المستحيل",
      icon: Zap,
      desc: "نحن لا نكتب أكواداً بل نبني إمبراطوريات رقمية. تقنية حلول متكاملة ومبتكرة تخدم الشركات، مصممة بأعلى معايير الهندسة لتواكب تسارع المستقبل وتضمن لك تفوقاً تقنياً لا ينافس. نمنحك أنظمة صلبة، سريعة، ومصممة للتوسع.",
      benefits: ["بنية تحتية لا تعرف التعطل", "تكامل أنظمة يزيل الحواجز", "برمجيات مخصصة تهيمن على السوق"]
    },
    {
      id: "business-management",
      title: "إدارة الأعمال (Business Management)",
      subtitle: "قيادة صارمة ونمو بلا قيود",
      icon: LineChart,
      desc: "القيادة تحتاج لبيانات، والبيانات تحتاج لأنظمتنا. حلول شاملة لإدارة وتطوير الأعمال، تمنحك السيطرة الكاملة والرؤية الواضحة لنمو مؤسستك. نربط كافة أطراف شركتك في لوحة تحكم واحدة تحيل الفوضى إلى دقة متناهية.",
      benefits: ["رؤية بانورامية لحظية للأداء", "أتمتة تسحق الروتين الإداري", "تحكم مركزي يعزز الإنتاجية"]
    },
    {
      id: "problem-solving",
      title: "حل المشكلات (Problem Solving)",
      subtitle: "نخترق الأزمات ونبتكر الحلول",
      icon: Brain,
      desc: "نحن نعشق التحديات التي يتهرب منها الآخرون. حلول ذكية وسريعة لأصعب المشكلات التقنية والإدارية، نعتمد على التحليل الاستباقي لابتكار مسارات غير تقليدية. أياً كان عنق الزجاجة في عملياتك، لدينا المطرقة التي تحطمه.",
      benefits: ["تحليل جذري يهدم أصل المشكلة", "حلول هندسية غير مألوفة", "سرعة استجابة تقضي على الخسائر"]
    }
  ];

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 blur-[100px] z-0" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">ماذا نفعل</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
            نحن القوة الضاربة خلف تحولك الرقمي. نقدم ثلاثة محاور استراتيجية صُممت لتمزيق القيود التقليدية وإطلاق العنان لأعمالك.
          </p>
        </div>
      </div>

      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {offerings.map((offering, idx) => (
              <motion.div 
                key={offering.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row gap-12 lg:gap-20 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2">
                  <div className="bg-gray-50 border border-gray-100 rounded-[3rem] p-12 aspect-square flex flex-col justify-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-700" />
                    <offering.icon className="w-24 h-24 text-primary mb-8" strokeWidth={1.5} />
                    <h3 className="text-3xl font-black text-secondary mb-4">{offering.title}</h3>
                    <p className="text-primary font-bold text-lg mb-0">{offering.subtitle}</p>
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 space-y-8">
                  <p className="text-xl text-gray-600 leading-relaxed font-medium">
                    {offering.desc}
                  </p>
                  
                  <div className="space-y-4">
                    {offering.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-4 bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Zap className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-bold text-gray-800 text-lg">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Link href="/contact" className="inline-flex items-center gap-3 bg-secondary hover:bg-primary text-white px-8 py-4 rounded-xl font-bold transition-colors">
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