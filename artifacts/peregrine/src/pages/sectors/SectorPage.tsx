import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { useParams, Link, useLocation } from "wouter";
import { SECTORS_DATA } from "./SectorsHub";
import { ArrowRight, CheckCircle2, Zap, Target } from "lucide-react";
import { motion } from "framer-motion";

// Enhanced copy focusing on specific engineering outcomes
const SECTOR_DETAILS: Record<string, { subtitle: string, features: string[], stats: string, overview: string }> = {
  "education": {
    subtitle: "بنية تحتية تستوعب التوسع الطلابي المفاجئ",
    overview: "إدارة المؤسسات الأكاديمية لا تحتمل سقوط الأنظمة وقت الامتحانات أو التسجيل. في بيريجرين، نحن نبني منصات LMS و ERP للجامعات والمدارس الكبرى مجهزة لتوزيع الأحمال (Load Balancing) بشكل آلي، وتوفير استقرار تام يربط الإدارة، بالمعلم، ببيانات الطالب المالية والأكاديمية.",
    features: ["بنية خوادم تتحمل ضغط آلاف المتصلين المتزامنين", "أتمتة دورات تسجيل الطلاب ودفع المصروفات", "تقارير تحليلية ترصد التراجع الأكاديمي آلياً", "تكامل تام مع بوابات الدفع والرسائل النصية"],
    stats: "أنظمتنا تضمن استقرار 100% خلال فترات ضغط التسجيل الجامعي، مع توفير مئات الساعات للإدارة."
  },
  "health": {
    subtitle: "هندسة برمجية تمنع الأخطاء الكارثية",
    overview: "في الرعاية الصحية، البطء أو الخطأ في النظام الطبي قد يعني خسارة حياة. تقنياتنا مصممة بدقة معصومة للربط اللحظي بين قسم الاستقبال، أطباء الطوارئ، المختبر، والصيدلية. نحن نؤمن ملفات المرضى ببروتوكولات تشفير صحية صارمة تمنع التسريب تماماً.",
    features: ["نظام EMR يمنع تعارض الأدوية آلياً", "لوحات تحكم لحظية لإشغال الأسرة والعناية", "جدولة ذكية تقضي على طوابير الانتظار", "تشفير بيانات يحترم المعايير الطبية العالمية"],
    stats: "نجحنا في تقليص زمن إصدار وتسليم الوصفات الطبية للمختبر والصيدلية للصفر."
  },
  "management": {
    subtitle: "نظام مركزي يقتلع العشوائية الإدارية",
    overview: "توسع الشركات يخلق جزراً منعزلة من البيانات بين الإدارات. نحن نقوم بإغلاق هذه الفجوات عبر أنظمة تخطيط موارد (ERP) صارمة. برمجياتنا تُخضع كل عملية شراء، إجازة، أو صرف مخزني لدورة موافقات آلية تمنع الهدر المالي والتشغيلي من جذوره.",
    features: ["ربط محاسبي حي مع حركات المخازن والمبيعات", "أتمتة كشوف الرواتب والضرائب والخصومات", "تقارير ذكاء أعمال (BI) لمتخذي القرار", "صلاحيات ولوج صارمة للموظفين والمديرين"],
    stats: "الشركات المعتمدة على نظامنا خفضت الهدر المالي الناتج عن الأخطاء البشرية بنسبة تتجاوز 40%."
  },
  "cybersecurity": {
    subtitle: "عزل كامل لخوادمك ضد التهديدات",
    overview: "الهجمات الرقمية لا تنام. نحن لا نوفر برامج حماية جاهزة، بل نبني هندسة أمنية دفاعية تحيط ببنيتك التحتية. من خلال مراكز عمليات الأمان (SOC) واختبارات الاختراق الاستباقية، نكتشف الثغرات في أنظمتك ونرقعها قبل أن يصل إليها أي مخترق.",
    features: ["تشفير قواعد البيانات بمقاييس القطاع البنكي", "رصد آلي ومستمر لمحاولات الولوج غير المصرح", "سياسات تعافي واسترداد فوري في حالة الكوارث", "اختبارات اختراق عمياء (Red Teaming)"],
    stats: "سجل نظيف تماماً من الاختراقات الناجحة لعملائنا المتعاقدين على خدمات التأمين الشامل."
  },
  "smart-solutions": {
    subtitle: "إنترنت أشياء (IoT) يوقف الهدر الصناعي",
    overview: "الصيانة بعد العطل تعني توقف خطوط الإنتاج أو تلف المخزون. نحن نحقن منشآتك بمستشعرات ذكية ترتبط بأنظمة المراقبة المركزية، لتحليل حرارة الآلات، رطوبة المخازن، واستهلاك الكهرباء، وتطلق الإنذارات آلياً قبل وقوع الكارثة الصناعية.",
    features: ["مستشعرات تنبؤ بالأعطال الميكانيكية للآلات", "مراقبة آلية وحية لبيئات التخزين الباردة", "أنظمة تتبع أسطول تقيس سلوك السائق والوقود", "إدارة ذكية لإطفاء وإنارة المباني المركزية"],
    stats: "الصيانة التنبؤية عبر تقنياتنا وفرت ما يصل إلى 30% من تكلفة إصلاح المعدات المفاجئ."
  },
  "ai": {
    subtitle: "خوارزميات تعيد صياغة أهدافك التسويقية",
    overview: "لديك سنوات من بيانات المبيعات والعملاء، لكنها مجرد أرقام صامتة. فريقنا يبني لك نماذج تعلم آلة (Machine Learning) تستخرج الأنماط المخفية وتتنبأ بالطلب المستقبلي، لتحول مؤسستك من حالة رد الفعل إلى حالة الاستباق في تلبية احتياجات السوق.",
    features: ["نماذج تنبؤ آلي بطلبيات المخزون الموسمية", "محركات توصية ذكية لرفع قيمة سلة الشراء", "تفريغ فواتير ومستندات بتقنية OCR فائقة الدقة", "روبوتات خدمة عملاء مدربة على سياسات شركتك"],
    stats: "دقة تجاوزت 85% في توقع اتجاهات الشراء الفصلية لعملاء قطاع التجزئة المعتمدين على ذكائنا."
  }
};

export default function SectorPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const sector = SECTORS_DATA.find(s => s.id === id);
  const details = id ? SECTOR_DETAILS[id] : null;

  if (!sector || !details) {
    setLocation("/not-found");
    return null;
  }

  const Icon = sector.icon;

  return (
    <PageWrapper>
      {/* Hero */}
      <div className="relative min-h-[65vh] flex items-center overflow-hidden">
        <ParallaxBg 
          src={sector.image} 
          opacity={0.4} 
          overlay="bg-gradient-to-r from-secondary via-secondary/95 to-secondary/80 mix-blend-multiply" 
          intensity={12}
        />
        
        <div className="container relative z-10 mx-auto px-4 pt-20 pb-12">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/sectors" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors font-bold uppercase tracking-wider text-sm bg-white/5 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10 hover:bg-white/10">
              <ArrowRight className="w-4 h-4" /> الرجوع لقائمة القطاعات
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-8"
          >
            <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center ${sector.color} bg-white shadow-[0_0_40px_rgba(255,255,255,0.1)] border border-gray-100 shrink-0`}>
              <Icon className="w-12 h-12 drop-shadow-sm" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-3 text-glow">{sector.title}</h1>
              <p className="text-2xl md:text-3xl text-accent font-black drop-shadow-md">{details.subtitle}</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="py-24 bg-gray-50 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20">
            
            <div className="md:col-span-8 space-y-16">
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-black text-secondary mb-8 flex items-center gap-4">
                  <Zap className="w-8 h-8 text-primary drop-shadow-sm" /> التحدي والمقاربة
                </h2>
                <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm">
                  <p className="text-xl text-gray-700 leading-relaxed font-medium">
                    {details.overview}
                  </p>
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-black text-secondary mb-8 flex items-center gap-4">
                  <Target className="w-8 h-8 text-primary drop-shadow-sm" /> الترسانة التقنية المخصصة
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {details.features.map((feature, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-4 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
                      <CheckCircle2 className="w-7 h-7 text-accent shrink-0 mt-0.5" />
                      <span className="font-black text-gray-800 text-lg leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.section>
            </div>

            <div className="md:col-span-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-secondary text-white p-10 rounded-[2.5rem] sticky top-28 shadow-[0_20px_60px_rgb(0,0,0,0.15)] border border-white/10"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full blur-2xl pointer-events-none" />
                <h3 className="text-3xl font-black mb-8">النتيجة المؤسسية</h3>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mb-10">
                  <p className="text-xl text-white/95 leading-relaxed font-bold border-r-4 border-accent pr-4">
                    {details.stats}
                  </p>
                </div>
                <Link href="/contact" className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-white hover:text-secondary text-white font-black py-5 text-xl rounded-xl transition-all shadow-lg hover:-translate-y-1">
                  اطلب استشارة للقطاع
                </Link>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}