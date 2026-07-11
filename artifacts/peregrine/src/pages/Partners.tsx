import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Link } from "wouter";
import { Cloud, Shield, Network } from "lucide-react";
import { motion } from "framer-motion";
import bgMeshImg from "@assets/generated_images/bg-mesh.jpg";

export default function Partners() {
  const partners = [
    {
      id: "nexacloud",
      name: "NexaCloud",
      arabicName: "نيكساس كلاود",
      role: "شريك البنية التحتية السحابية",
      icon: Cloud,
      desc: "نتعاون مع نيكساس لاستضافة بيانات عملائنا الحساسة على خوادم فائقة الأمان والسرعة. تضمن هذه الشراكة قدرة أنظمتنا على تحمل الملايين من العمليات المتزامنة باستقرار تشغيلي يبلغ 99.9%.",
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      id: "aegisshield",
      name: "Aegis Shield",
      arabicName: "إيجيس شيلد",
      role: "مزود حلول التشفير المتقدمة",
      icon: Shield,
      desc: "شراكتنا مع إيجيس تتيح لنا دمج طبقات حماية بمقاييس عسكرية في كافة أنظمتنا الإدارية والمالية. نحن نضمن بقاء بياناتك المالية وسجلات عملائك في بيئة مشفرة ومغلقة تماماً.",
      color: "text-emerald-500",
      bg: "bg-emerald-50"
    },
    {
      id: "menasystems",
      name: "MenaSystems",
      arabicName: "مينا سيستمز",
      role: "الشريك الإقليمي لتكامل الأنظمة",
      icon: Network,
      desc: "من خلال شبكة مينا سيستمز الواسعة وخبرتها اللوجستية، نتمكن من نشر، تركيب، ودعم معداتنا وبرمجياتنا للعملاء الكبار بسلاسة تامة في 12 دولة بمنطقة الشرق الأوسط.",
      color: "text-purple-500",
      bg: "bg-purple-50"
    }
  ];

  return (
    <PageWrapper>
      <div className="relative py-32 overflow-hidden text-white">
        <ParallaxBg 
          src={bgMeshImg} 
          opacity={0.5} 
          overlay="bg-secondary/95 mix-blend-multiply" 
          intensity={10}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-glow">تحالفات مبنية على الموثوقية.</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto font-medium leading-relaxed">
              لأننا نقدم حلولاً للشركات التي لا تحتمل الفشل، نحن نختار شركاءنا التكنولوجيين بعناية فائقة. ندمج طاقاتنا مع نخبة المزودين لابتكار بنية تقنية صلبة لا تُقهر.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          
          <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
            {partners.map((partner, idx) => (
              <motion.div 
                key={partner.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="bg-white rounded-[2.5rem] p-10 md:p-12 border border-gray-100 shadow-[0_10px_40px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col group"
              >
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${partner.bg} ${partner.color} shadow-inner group-hover:scale-105 transition-transform duration-300 shrink-0`}>
                    <partner.icon className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-secondary tracking-tight" dir="ltr">{partner.name}</h3>
                    <span className="text-sm font-bold text-gray-500">{partner.arabicName}</span>
                  </div>
                </div>
                
                <h4 className="text-lg font-bold text-primary mb-4">{partner.role}</h4>
                <p className="text-gray-600 text-lg leading-relaxed font-medium flex-1">
                  {partner.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden bg-primary shadow-2xl"
          >
            <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary/40" />
            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">هل تقدم تكنولوجيا تدعم الاستقرار؟</h2>
              <p className="text-xl text-white/90 mb-10 font-medium leading-relaxed">
                نحن نبحث دائماً عن رواد البنية التحتية، مزودي الأمان، والأنظمة السحابية الذين يشاركوننا الالتزام بتقديم جودة مؤسسية حقيقية خالية من الأعذار.
              </p>
              <Link href="/contact" className="inline-block bg-white text-secondary font-black text-xl px-12 py-5 rounded-2xl hover:bg-gray-50 hover:-translate-y-1 transition-all shadow-xl">
                ناقش فرص الشراكة معنا
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </PageWrapper>
  );
}