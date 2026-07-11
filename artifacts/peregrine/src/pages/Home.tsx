import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { Zap, Shield, Target, Award, ArrowUpRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import heroTechImg from "@assets/generated_images/hero-tech.jpg";

const SECTORS = [
  { id: "education", title: "التعليم", desc: "نصنع منصات تعليمية ذكية تحرر المعرفة.", color: "bg-blue-50 text-blue-600" },
  { id: "health", title: "الصحة", desc: "أنظمة رعاية صحية تقلل الأخطاء البشرية للصفر.", color: "bg-teal-50 text-teal-600" },
  { id: "management", title: "الإدارة", desc: "أتمتة شاملة تمنحك السيطرة المطلقة.", color: "bg-purple-50 text-purple-600" },
  { id: "cybersecurity", title: "الأمن السيبراني", desc: "حصون رقمية لا تُخترق لبنية تحتية آمنة.", color: "bg-slate-50 text-slate-800" },
  { id: "smart-solutions", title: "الحلول الذكية", desc: "نجعل مصانعك ومبانيك تتحدث لغة البيانات.", color: "bg-orange-50 text-orange-600" },
  { id: "ai", title: "الذكاء الاصطناعي", desc: "خوارزميات تحول الأرقام إلى قرارات حاسمة.", color: "bg-indigo-50 text-indigo-600" }
];

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-secondary text-white">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroTechImg} 
            alt="Peregrine Technology" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/80" />
        </div>

        <div className="container relative z-10 mx-auto px-4 pt-20 pb-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm"
            >
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-bold tracking-wide">السرعة التي تغير قواعد اللعبة</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 tracking-tight"
            >
              لا تواكب المستقبل. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">اصنعه معنا.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
            >
              في بيريجرين، نبني بنية تحتية رقمية جريئة تمنحك تفوقاً تنافسياً لا يُقهر. حلول تقنية خارقة تحول التعقيد إلى قوة، وتدفع أعمالك للتحليق كالصقر.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link href="/what-we-do" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 shadow-lg shadow-primary/30 flex items-center gap-2">
                اكتشف ما نصنعه <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold transition-all border border-white/20">
                اقدح شرارة التغيير
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sectors Preview */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-black text-primary mb-2 uppercase tracking-wider">قطاعاتنا</h2>
              <h3 className="text-4xl md:text-5xl font-black text-secondary tracking-tight">نهيمن على المشهد التقني</h3>
              <p className="text-lg text-gray-600 mt-4 leading-relaxed font-medium">نبني أسلحتك الرقمية في كل قطاع. من الرعاية الصحية للتعليم للأمن السيبراني، نمنحك التكنولوجيا التي تضعك في الصدارة.</p>
            </div>
            <Link href="/sectors" className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all bg-white px-6 py-3 rounded-full shadow-sm border border-gray-100">
              اخترق سوقك الآن <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {SECTORS.map((sector, idx) => (
              <Link key={sector.id} href={`/sectors/${sector.id}`} className="block">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 hover:border-primary/50 hover:shadow-2xl transition-all group h-full flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${sector.color} group-hover:scale-110 transition-transform`}>
                      <Target className="w-6 h-6" />
                    </div>
                    <h4 className="text-2xl font-black text-secondary mb-2">{sector.title}</h4>
                    <p className="text-gray-500 leading-relaxed mb-6 font-medium">{sector.desc}</p>
                  </div>
                  <div className="flex justify-end">
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-5 h-5 transform group-hover:rotate-45 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Award className="w-20 h-20 text-accent mx-auto mb-8 drop-shadow-lg" />
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">هل أنت مستعد للهيمنة؟</h2>
            <p className="text-xl md:text-2xl text-white/90 mb-10 font-medium">النجاح لا ينتظر. حوّل مؤسستك إلى قوة رقمية لا تقهر باختيار بيريجرين.</p>
            <Link href="/contact" className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-2xl">
              ابدأ التحول الآن <ArrowLeft className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}