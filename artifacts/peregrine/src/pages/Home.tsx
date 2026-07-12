import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Link } from "wouter";
import { Zap, Target, Award, ArrowUpRight, ArrowLeft, ShieldCheck, Cog } from "lucide-react";
import { motion } from "framer-motion";
import heroTechImg from "@assets/generated_images/hero-tech.jpg";
import bgMeshImg from "@assets/generated_images/bg-mesh.jpg";

const SECTORS = [
  { id: "education", title: "التعليم", desc: "أنظمة تدير آلاف الطلاب وتراقب الأداء الأكاديمي لحظة بلحظة، دون أي أعطال في أوقات الذروة.", color: "bg-primary/5 text-primary shadow-primary/20" },
  { id: "health", title: "الصحة", desc: "سجلات طبية إلكترونية وحجوزات دقيقة تقلل من وقت الانتظار وتلغي الأخطاء الورقية تماماً.", color: "bg-accent/10 text-accent-foreground shadow-accent/20" },
  { id: "management", title: "الإدارة", desc: "أتمتة شاملة للموارد البشرية والمالية؛ لتتخذ قراراتك بناءً على تقارير حية، لا تخمينات.", color: "bg-primary/5 text-primary shadow-primary/20" },
  { id: "cybersecurity", title: "الأمن السيبراني", desc: "جدران حماية استباقية وتشفير معقد يضمن بقاء بيانات عملائك الحساسة بعيدة عن متناول المخترقين.", color: "bg-accent/10 text-accent-foreground shadow-accent/20" },
  { id: "smart-solutions", title: "الحلول الذكية", desc: "ربط أجهزة مصنعك أو منشأتك بإنترنت الأشياء (IoT) لتراقب استهلاك الطاقة وتتوقع الصيانة قبل حدوث العطل.", color: "bg-primary/5 text-primary shadow-primary/20" },
  { id: "ai", title: "الذكاء الاصطناعي", desc: "خوارزميات مخصصة تحلل تاريخ مبيعاتك وتتوقع اتجاهات السوق، لتسبق منافسيك بخطوة دائماً.", color: "bg-accent/10 text-accent-foreground shadow-accent/20" }
];

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden text-white">
        <ParallaxBg 
          src={heroTechImg} 
          opacity={0.35} 
          overlay="bg-gradient-to-r from-secondary/95 via-secondary/90 to-secondary/80 mix-blend-multiply" 
        />

        <div className="container relative z-10 mx-auto px-4 pt-20 pb-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full dark-glass-panel mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-bold tracking-wide text-white/90">هندسة تقنية للشركات الجادة</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 tracking-tight text-glow"
            >
              نبني التكنولوجيا التي <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-accent/50 to-accent">تُدير أعمالك بكفاءة.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-medium"
            >
              في بيريجرين، نحن لا نبيع وعوداً تسويقية؛ نحن نصمم وننفذ بنية تحتية برمجية صلبة. من تأمين قواعد البيانات المعقدة إلى أتمتة الإدارة اليومية، نحن الشريك التقني الذي يحول التحديات التشغيلية العالقة إلى سلاسة مطلقة.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-5"
            >
              <Link href="/what-we-do" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:-translate-y-1 shadow-[0_10px_40px_-10px_rgba(201,162,75,0.6)] flex items-center gap-2">
                تعرف على آلية عملنا <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="dark-glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:-translate-y-1">
                تحدث مع خبرائنا
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs font-bold uppercase tracking-widest">اكتشف المزيد</span>
          <div className="w-[1px] h-12 bg-white/20 overflow-hidden relative">
            <motion.div 
              animate={{ y: [0, 48] }} 
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-accent" 
            />
          </div>
        </motion.div>
      </section>

      {/* Sectors Preview */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        {/* Subtle decorative background */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-3xl">
              <h2 className="text-sm font-black text-primary mb-3 uppercase tracking-widest">مجالات التخصص</h2>
              <h3 className="text-4xl md:text-5xl font-black text-secondary tracking-tight leading-tight">حلول مصممة للقطاعات التي <br/> لا تحتمل التوقف.</h3>
              <p className="text-lg text-gray-600 mt-6 leading-relaxed font-medium">
                تقنياتنا لا تناسب الجميع. إنها مبنية خصيصاً للمؤسسات التي تعتمد في أرباحها وسمعتها على استقرار أنظمتها. نحن نزود هذه القطاعات بالصلابة التقنية التي تحتاجها.
              </p>
            </div>
            <Link href="/sectors" className="flex items-center gap-2 text-secondary font-bold hover:text-primary transition-colors bg-white px-8 py-4 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1">
              عرض تفاصيل القطاعات <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {SECTORS.map((sector, idx) => (
              <Link key={sector.id} href={`/sectors/${sector.id}`} className="block h-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 hover:border-primary/30 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 group h-full flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${sector.color} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Target className="w-7 h-7" />
                    </div>
                    <h4 className="text-2xl font-black text-secondary mb-4">{sector.title}</h4>
                    <p className="text-gray-500 leading-relaxed mb-8 font-medium">{sector.desc}</p>
                  </div>
                  <div className="flex justify-end mt-auto pt-4 border-t border-gray-50">
                    <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5 transform group-hover:rotate-45 transition-transform duration-300" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators / Mini Approach */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { icon: Cog, title: "هندسة لا تساوم", desc: "أكواد نظيفة وقابلة للتوسع. لا نستخدم القوالب الجاهزة المتهالكة بل نبني نظامك من الصفر ليلائم حجم أعمالك." },
              { icon: ShieldCheck, title: "استقرار صارم", desc: "نختبر أنظمتنا تحت أقسى ظروف الضغط لضمان عدم تعرض بياناتك لأي ثغرة أو بطء أثناء الاستخدام اليومي." },
              { icon: Zap, title: "تنفيذ حاسم", desc: "نحترم جداول التسليم. مشاريعنا تُنفذ بخطة زمنية واضحة ومراحل تسليم قابلة للاختبار منذ اليوم الأول." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6"
              >
                <div className="w-20 h-20 mx-auto bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-black text-secondary mb-4">{feature.title}</h4>
                <p className="text-gray-600 font-medium leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <ParallaxBg 
          src={bgMeshImg} 
          opacity={0.4} 
          overlay="bg-secondary mix-blend-normal" 
          intensity={10}
        />
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel max-w-4xl mx-auto rounded-[3rem] p-12 md:p-20 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/40" />
            <div className="relative z-10">
              <Award className="w-20 h-20 text-primary mx-auto mb-8" />
              <h2 className="text-4xl md:text-5xl font-black text-secondary mb-6 tracking-tight">الأنظمة المتهالكة تكلّفك الكثير.</h2>
              <p className="text-xl text-gray-700 mb-10 font-bold leading-relaxed">
                كل يوم تستمر فيه بالعمل بأدوات تقنية غير مترابطة هو هدر صريح لمواردك. دعنا نراجع بنيتك التقنية ونوضح لك بالأرقام كيف يمكن تحسينها اليوم.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-3 bg-secondary text-white px-10 py-5 rounded-2xl font-black text-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                احجز جلسة تقييم تقني <ArrowLeft className="w-6 h-6" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}