import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Link } from "wouter";
import { 
  GraduationCap, 
  Stethoscope, 
  Briefcase, 
  ShieldAlert, 
  Cpu, 
  BrainCircuit,
  ArrowLeft
} from "lucide-react";
import { motion } from "framer-motion";

import sectorEducationImg from "@assets/generated_images/sector-education.jpg";
import sectorHealthImg from "@assets/generated_images/sector-health.jpg";
import sectorManagementImg from "@assets/generated_images/sector-management.jpg";
import sectorCyberImg from "@assets/generated_images/sector-cyber.jpg";
import sectorSmartImg from "@assets/generated_images/sector-smart.jpg";
import sectorAiImg from "@assets/generated_images/sector-ai.jpg";
import bgMeshImg from "@assets/generated_images/bg-mesh.jpg";

export const SECTORS_DATA = [
  { 
    id: "education", 
    title: "التعليم العالي والمدارس", 
    icon: GraduationCap,
    desc: "منصات إدارة أكاديمية تتجاوز تسجيل الحضور؛ نحن نبني أنظمة تحلل بيانات آلاف الطلاب في الوقت الفعلي لدعم اتخاذ القرار المؤسسي.", 
    color: "bg-primary/5 text-primary",
    image: sectorEducationImg
  },
  { 
    id: "health", 
    title: "الرعاية الصحية والمستشفيات", 
    icon: Stethoscope,
    desc: "نبرمج دقة تنقذ الأرواح. أنظمة مستشفيات تلغي التداخل الورقي، وتؤمّن ملفات المرضى، وتنظم عمل المختبرات والصيدليات بصرامة مطلقة.", 
    color: "bg-accent/10 text-accent-foreground",
    image: sectorHealthImg
  },
  { 
    id: "management", 
    title: "إدارة المؤسسات الكبرى", 
    icon: Briefcase,
    desc: "أنظمة ERP مخصصة تمنح مجالس الإدارات رؤية بانورامية حية؛ لتربط الحسابات بالموارد البشرية وسلاسل الإمداد في واجهة قرار مركزية.", 
    color: "bg-primary/5 text-primary",
    image: sectorManagementImg
  },
  { 
    id: "cybersecurity", 
    title: "الأمن السيبراني والدفاع", 
    icon: ShieldAlert,
    desc: "نحن لا نبيع مضادات فيروسات؛ نحن نبني جدراناً استباقية ومراكز عمليات (SOC) تعزل شبكتك الحساسة عن أي محاولات اختراق أو تسريب.", 
    color: "bg-accent/10 text-accent-foreground",
    image: sectorCyberImg
  },
  { 
    id: "smart-solutions", 
    title: "المدن والمصانع الذكية", 
    icon: Cpu,
    desc: "ندخل مصانعك في حقبة إنترنت الأشياء (IoT). أتمتة صناعية تجمع بيانات الأجهزة للتنبؤ بأعطال المعدات وتوفير هدر الطاقة الضخم.", 
    color: "bg-primary/5 text-primary",
    image: sectorSmartImg
  },
  { 
    id: "ai", 
    title: "الذكاء الاصطناعي المؤسسي", 
    icon: BrainCircuit,
    desc: "نحوّل سجلات بياناتك الخام إلى خوارزميات تتوقع اتجاهات السوق، وتحلل سلوك عملائك لتصنع استراتيجيات نمو تنافسية مدمرة.", 
    color: "bg-accent/10 text-accent-foreground",
    image: sectorAiImg
  }
];

export default function SectorsHub() {
  return (
    <PageWrapper>
      <div className="relative py-32 overflow-hidden text-white min-h-[60vh] flex items-center">
        <ParallaxBg 
          src={bgMeshImg} 
          opacity={0.6} 
          overlay="bg-secondary/95 mix-blend-multiply" 
          intensity={15}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight text-glow">بنية تحتية للقطاعات الحرجة.</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto font-medium leading-relaxed">
              تقنياتنا ليست للجميع. نحن نوجه هندستنا للقطاعات التي تعتمد في أرباحها، وسمعتها، وسلامة عملائها على استقرار فوري لا يقبل أعذار التوقف الفني.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
            {SECTORS_DATA.map((sector, idx) => (
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-[0_10px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:border-primary/30 transition-all duration-500 group flex flex-col"
              >
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-secondary/40 group-hover:bg-transparent transition-colors duration-700 z-10 mix-blend-multiply" />
                  <img src={sector.image} alt={sector.title} className="w-full h-full object-cover scale-[1.05] group-hover:scale-[1.15] transition-transform duration-1000" />
                </div>
                <div className="p-8 lg:p-10 flex-1 flex flex-col">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 -mt-16 relative z-20 shadow-xl ${sector.color} bg-white group-hover:-translate-y-2 transition-transform duration-300 border border-gray-50`}>
                    <sector.icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-3xl font-black text-secondary mb-4 tracking-tight">{sector.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8 flex-1 font-medium text-lg">{sector.desc}</p>
                  
                  <Link href={`/sectors/${sector.id}`} className="inline-flex items-center gap-3 font-black text-primary group-hover:text-secondary text-lg transition-colors border-t border-gray-100 pt-6">
                    استكشف هندسة القطاع <ArrowLeft className="w-6 h-6" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}