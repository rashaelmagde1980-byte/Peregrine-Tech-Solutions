import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Link } from "wouter";
import { Cloud, Shield, Network, ArrowLeft } from "lucide-react";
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
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      id: "aegisshield",
      name: "Aegis Shield",
      arabicName: "إيجيس شيلد",
      role: "مزود حلول التشفير المتقدمة",
      icon: Shield,
      desc: "شراكتنا مع إيجيس تتيح لنا دمج طبقات حماية بمقاييس عسكرية في كافة أنظمتنا الإدارية والمالية. نحن نضمن بقاء بياناتك المالية وسجلات عملائك في بيئة مشفرة ومغلقة تماماً.",
      color: "text-accent",
      bg: "bg-accent/20"
    },
    {
      id: "menasystems",
      name: "MenaSystems",
      arabicName: "مينا سيستمز",
      role: "الشريك الإقليمي لتكامل الأنظمة",
      icon: Network,
      desc: "من خلال شبكة مينا سيستمز الواسعة وخبرتها اللوجستية، نتمكن من نشر، تركيب، ودعم معداتنا وبرمجياتنا للعملاء الكبار بسلاسة تامة في 12 دولة بمنطقة الشرق الأوسط.",
      color: "text-primary",
      bg: "bg-primary/10"
    }
  ];

  return (
    <PageWrapper>
      <div className="relative pt-32 pb-20 overflow-hidden bg-background">
        <div className="absolute inset-0 bg-noise opacity-50 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8">
              <span className="text-xs font-bold tracking-widest uppercase text-white/80">شركاء النجاح</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white">
              تحالفات مبنية على <span className="gradient-gold">الموثوقية.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto font-medium leading-relaxed mb-10">
              لأننا نقدم حلولاً للشركات التي لا تحتمل الفشل، نحن نختار شركاءنا التكنولوجيين بعناية فائقة. ندمج طاقاتنا مع نخبة المزودين لابتكار بنية تقنية صلبة لا تُقهر.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all hover:gap-4 w-full sm:w-auto">
                ناقش فرص الشراكة <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="py-24 bg-card border-t border-white/5 relative overflow-hidden">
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
                className="bg-background rounded-[2.5rem] p-10 md:p-12 border border-white/5 hover:border-primary/30 transition-all duration-300 flex flex-col group"
              >
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-white/10">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center bg-white/5 text-primary border border-white/10 group-hover:bg-primary group-hover:text-primary-foreground transition-transform duration-300 shrink-0`}>
                    <partner.icon className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight" dir="ltr">{partner.name}</h3>
                    <span className="text-sm font-bold text-gray-400">{partner.arabicName}</span>
                  </div>
                </div>
                
                <h4 className="text-lg font-bold text-primary mb-4">{partner.role}</h4>
                <p className="text-gray-400 text-lg leading-relaxed font-medium flex-1">
                  {partner.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden bg-background border border-white/10"
          >
            <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white">هل تقدم تكنولوجيا تدعم الاستقرار؟</h2>
              <p className="text-xl text-gray-400 mb-10 font-medium leading-relaxed">
                نحن نبحث دائماً عن رواد البنية التحتية، مزودي الأمان، والأنظمة السحابية الذين يشاركوننا الالتزام بتقديم جودة مؤسسية حقيقية خالية من الأعذار.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-black text-xl px-12 py-5 rounded-full hover:bg-primary/90 hover:-translate-y-1 hover:gap-4 transition-all">
                ناقش فرص الشراكة معنا <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </PageWrapper>
  );
}