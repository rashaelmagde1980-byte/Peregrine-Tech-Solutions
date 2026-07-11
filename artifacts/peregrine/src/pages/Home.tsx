import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { ArrowLeft, Zap, Shield, Target, Award, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const SECTORS = [
  { id: "education", title: "قطاع التعليم", desc: "أنظمة ذكية لإدارة المدارس والجامعات", color: "bg-blue-50 text-blue-600" },
  { id: "health", title: "قطاع الصحة", desc: "حلول تقنية للرعاية الصحية وإدارة المستشفيات", color: "bg-teal-50 text-teal-600" },
  { id: "management", title: "قطاع الإدارة", desc: "منصات متكاملة لإدارة الموارد البشرية والمالية", color: "bg-purple-50 text-purple-600" },
  { id: "cybersecurity", title: "الأمن السيبراني", desc: "حماية متقدمة للبنية التحتية الرقمية", color: "bg-slate-50 text-slate-800" },
  { id: "smart-solutions", title: "الحلول الذكية", desc: "إنترنت الأشياء وأتمتة العمليات الصناعية", color: "bg-orange-50 text-orange-600" },
  { id: "ai", title: "الذكاء الاصطناعي", desc: "تحليل البيانات وتعلم الآلة لدعم اتخاذ القرار", color: "bg-indigo-50 text-indigo-600" }
];

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-secondary text-white">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/attached_assets/generated_images/hero-tech.jpg" 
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
              <span className="text-sm font-semibold tracking-wide">أسرع وأدق حلول التقنية</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold leading-tight mb-6"
            >
              صمم المستقبل <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">بسرعة البيريجرين</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
            >
              حلول تقنية متكاملة ومبتكرة تخدم الشركات، صُممت بأعلى معايير الجودة لتواكب تسارع المستقبل وتمنحك السيطرة الكاملة على نمو أعمالك.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link href="/services" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 shadow-lg shadow-primary/30 flex items-center gap-2">
                استكشف خدماتنا <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold transition-all border border-white/20">
                احجز استشارة
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do Summary */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary mb-2 uppercase tracking-wider">ماذا نفعل</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-secondary">منظومة حلول لا تعرف الحدود</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "حلول تقنية (Tic Solution)", icon: Zap, desc: "تقنية حلول متكاملة ومبتكرة تخدم الشركات، مصممة بأعلى معايير الجودة." },
              { title: "إدارة الأعمال (Business Mgt)", icon: Target, desc: "حلول شاملة لإدارة وتطوير الأعمال، تمنحك السيطرة الكاملة والرؤية الواضحة." },
              { title: "حل المشكلات (Problem Solving)", icon: Shield, desc: "حلول ذكية وسريعة لأصعب التحديات، نعتمد على التحليل الدقيق والابتكار." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 border border-gray-100 p-8 rounded-3xl hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-secondary mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Preview */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary mb-2 uppercase tracking-wider">قطاعاتنا</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-secondary">نغطي كافة القطاعات الحيوية</h3>
              <p className="text-gray-600 mt-4 leading-relaxed">خبراتنا تمتد عبر مختلف القطاعات لتقديم أنظمة مخصصة تلبي احتياجات كل سوق بفعالية وكفاءة.</p>
            </div>
            <Link href="/sectors" className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
              عرض كل القطاعات <ArrowLeft className="w-5 h-5" />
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
                  className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all group h-full flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${sector.color}`}>
                      <Target className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-secondary mb-2">{sector.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed mb-6">{sector.desc}</p>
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
            <Award className="w-16 h-16 text-accent mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">جاهز للتحليق بأعمالك؟</h2>
            <p className="text-xl text-white/80 mb-10">دعنا نناقش كيف يمكن لحلول بيريجرين التقنية أن تحدث نقلة نوعية في مؤسستك.</p>
            <Link href="/contact" className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl">
              تواصل معنا الآن <ArrowLeft className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}