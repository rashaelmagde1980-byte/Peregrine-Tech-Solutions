import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Trophy, Users, Globe, Zap } from "lucide-react";
import { motion } from "framer-motion";
import bgAchievementsImg from "@assets/generated_images/bg-achievements.jpg";

export default function Achievements() {
  const stats = [
    { icon: Trophy, value: "+50", label: "نظاماً مفعّلاً", suffix: "" },
    { icon: Users, value: "+200", label: "مؤسسة تعتمد علينا", suffix: "" },
    { icon: Globe, value: "12", label: "سوقاً نخدمه", suffix: "" },
    { icon: Zap, value: "99.9%", label: "استقرار تشغيلي", suffix: "%" }
  ];

  return (
    <PageWrapper>
      <div className="relative py-32 overflow-hidden text-white">
        <ParallaxBg 
          src={bgAchievementsImg} 
          opacity={0.6} 
          overlay="bg-secondary/95 mix-blend-multiply" 
          intensity={12}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-glow">الأثر الذي نتركه.</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto font-medium leading-relaxed">
              نحن لا نقيس نجاحنا بعدد أسطر الكود، بل بالأثر الملموس الذي نتركه في جداول أرباح عملائنا واستقرار عملياتهم اليومية. الأرقام تتحدث بلغة الكفاءة.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats Counters */}
      <div className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5, type: "spring" }}
                className="text-center text-white"
              >
                <div className="w-20 h-20 mx-auto bg-white/20 backdrop-blur-md rounded-[1.5rem] flex items-center justify-center mb-6 shadow-xl border border-white/30">
                  <stat.icon className="w-10 h-10 text-white drop-shadow-md" />
                </div>
                <h3 className="text-5xl md:text-6xl font-black mb-3 text-glow" dir="ltr">{stat.value}</h3>
                <p className="text-white/90 font-bold text-xl tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline / Highlights */}
      <div className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-secondary text-center mb-20 tracking-tight">مسار نمو موثوق</h2>
          
          <div className="space-y-12 md:space-y-16 relative before:absolute before:inset-0 before:ml-6 md:before:ml-0 md:before:left-1/2 md:before:-translate-x-1/2 before:h-full before:w-1 before:bg-gradient-to-b before:from-primary/20 before:via-primary before:to-primary/20">
            
            {[
              { year: "2023", title: "اعتماد القطاع الصحي", desc: "أثبت نظامنا لإدارة المستشفيات صلابته بعد أن تم اعتماده ليكون العصب المركزي لـ 10 مستشفيات كبرى، مدعوماً بتقارير استقرار تجاوزت الـ 99.9%." },
              { year: "2022", title: "التمدد الجغرافي المدروس", desc: "افتتاح مراكز دعمنا الإقليمية وبدء تنفيذ مشاريع بنية تحتية برمجية معقدة للشركات في منطقة الخليج العربي بمعايير أمان صارمة." },
              { year: "2021", title: "تحالفات استراتيجية لضمان الجودة", desc: "توقيع اتفاقيات شراكة موثقة مع مزودي خدمات السحابة العالميين لضمان أقصى سرعات الاستجابة وتأمين بيانات عملائنا الإقليميين." },
              { year: "2020", title: "التأسيس كشريك هندسي", desc: "انطلاق بيريجرين برؤية واضحة: الاستغناء عن البرمجيات الهشة، وبناء أنظمة صلبة تعتمد عليها الشركات التي ترفض المساومة على جودة عملياتها." }
            ].map((item, idx) => (
              <div key={idx} className="relative flex flex-col md:flex-row items-center justify-between md:odd:flex-row-reverse group">
                
                {/* Center Node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-gray-50 bg-primary text-white shadow-xl flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-5 h-5" />
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="w-full pl-16 md:pl-0 md:w-[calc(50%-4rem)]"
                >
                  <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-[0_10px_40px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:border-primary/30 transition-all duration-300">
                    <span className="font-black text-accent text-2xl mb-3 block">{item.year}</span>
                    <h4 className="text-2xl font-black text-secondary mb-4">{item.title}</h4>
                    <p className="text-gray-600 text-lg font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
                
                {/* Empty space for the other side */}
                <div className="hidden md:block w-[calc(50%-4rem)]" />
              </div>
            ))}
            
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}