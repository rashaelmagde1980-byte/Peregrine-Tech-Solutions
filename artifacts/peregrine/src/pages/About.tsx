import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Target, Eye, Flag } from "lucide-react";
import { motion } from "framer-motion";
import aboutFalconImg from "@assets/generated_images/about-falcon.jpg";
import bgMeshImg from "@assets/generated_images/bg-mesh.jpg";

export default function About() {
  return (
    <PageWrapper>
      <div className="relative py-32 overflow-hidden text-white">
        <ParallaxBg 
          src={bgMeshImg} 
          opacity={0.6} 
          overlay="bg-secondary/95 mix-blend-multiply" 
          intensity={15}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight text-glow">نحن المهندسون خلف استقرارك.</h1>
            <p className="text-2xl text-gray-200 leading-relaxed font-medium">
              بيريجرين لم تولد في فراغ. لقد تأسسنا لإصلاح فجوة واضحة: الشركات الجادة تفتقر إلى شركاء تقنيين يتحدثون لغة الأعمال الصارمة، لا لغة الأكواد فقط.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] transform rotate-3" />
              <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none rounded-[2.5rem]" />
              <img 
                src={aboutFalconImg} 
                alt="Peregrine Falcon Symbol" 
                className="rounded-[2.5rem] shadow-[0_20px_60px_rgb(0,0,0,0.15)] relative z-10 w-full object-cover aspect-[4/5]"
              />
            </motion.div>
            
            <div className="space-y-20">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-black text-secondary mb-6 flex items-center gap-4">
                  <Target className="w-10 h-10 text-primary drop-shadow-sm" />
                  مهمتنا الهندسية
                </h2>
                <p className="text-gray-600 text-xl leading-relaxed font-medium">
                  اسمنا مستوحى من صقر البيريجرين؛ لأننا نؤمن بأن التدخل التقني يجب أن يكون سريعاً، حاسماً، وموجهاً بدقة نحو الهدف التشغيلي. نحن نقطع التعقيد التكنولوجي ونبني أنظمة شديدة الذكاء لتستطيع أنت التركيز على إدارة التوسع، دون إرهاقك بتفاصيل تقنية لا تهمك.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-4xl font-black text-secondary mb-6 flex items-center gap-4">
                  <Eye className="w-10 h-10 text-primary drop-shadow-sm" />
                  رؤيتنا للسوق
                </h2>
                <p className="text-gray-600 text-xl leading-relaxed font-medium">
                  نحن نرى مستقبلاً لا تُعاق فيه الشركات الكبرى بسبب برمجيات رديئة أو خوادم بطيئة. رؤيتنا هي أن نكون الذراع التقني الموثوق والأقوى في الشرق الأوسط لكل مؤسسة ترفض البقاء في منطقة الأنظمة المتهالكة.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-4xl font-black text-secondary mb-8 flex items-center gap-4">
                  <Flag className="w-10 h-10 text-primary drop-shadow-sm" />
                  مبادئنا الصارمة
                </h2>
                <ul className="grid grid-cols-2 gap-4">
                  {[
                    "هندسة لا تساوم", 
                    "دقة قتالية في التنفيذ", 
                    "شفافية في التسعير", 
                    "استجابة فورية للأزمات", 
                    "هوس باستقرار النظام", 
                    "أمان فولاذي للبيانات"
                  ].map((value, idx) => (
                    <li key={idx} className="bg-gray-50 p-5 rounded-2xl font-black text-secondary text-lg text-center border border-gray-100 hover:border-primary/40 hover:bg-white hover:shadow-md transition-all cursor-default">
                      {value}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}