import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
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

export const SECTORS_DATA = [
  { 
    id: "education", 
    title: "التعليم", 
    icon: GraduationCap,
    desc: "أدوات هجومية لتعليم الغد. منصات ذكية تحرر المعرفة وتحلل الأداء بصرامة.", 
    color: "bg-blue-50 text-blue-600",
    image: sectorEducationImg
  },
  { 
    id: "health", 
    title: "الصحة", 
    icon: Stethoscope,
    desc: "تكنولوجيا لا تخطئ. أنظمة مستشفيات تلغي الخطأ البشري لتضمن قرارات تنقذ الحيوات.", 
    color: "bg-teal-50 text-teal-600",
    image: sectorHealthImg
  },
  { 
    id: "management", 
    title: "الإدارة", 
    icon: Briefcase,
    desc: "سيطرة مطلقة. نربط مؤسستك بنظام تخطيط موارد شرس يقضي على العشوائية ويسحق الروتين.", 
    color: "bg-purple-50 text-purple-600",
    image: sectorManagementImg
  },
  { 
    id: "cybersecurity", 
    title: "الأمن السيبراني", 
    icon: ShieldAlert,
    desc: "حصون لا تقهر. نؤمّن بنيتك التحتية بحماية استباقية تصطاد التهديدات قبل ولادتها.", 
    color: "bg-slate-50 text-slate-800",
    image: sectorCyberImg
  },
  { 
    id: "smart-solutions", 
    title: "الحلول الذكية", 
    icon: Cpu,
    desc: "إنترنت أشياء ينطق بالبيانات. أتمتة صناعية تجعل مصانعك تتحرك بذكاء مستقل ومخيف.", 
    color: "bg-orange-50 text-orange-600",
    image: sectorSmartImg
  },
  { 
    id: "ai", 
    title: "الذكاء الاصطناعي", 
    icon: BrainCircuit,
    desc: "عقول رقمية تتوقع المستقبل. تحليل بيانات عنيف وخوارزميات تصنع قرارات تنافسية مدمرة.", 
    color: "bg-indigo-50 text-indigo-600",
    image: sectorAiImg
  }
];

export default function SectorsHub() {
  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">ساحات المعارك التقنية</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
            نحن لا نكتفي بتقديم الخدمات، نحن نهيمن على القطاعات. تقنياتنا الهجومية صُممت لتقود كل صناعة نحو التفوق.
          </p>
        </div>
      </div>

      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SECTORS_DATA.map((sector, idx) => (
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col"
              >
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-secondary/30 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img src={sector.image} alt={sector.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8 lg:p-10 flex-1 flex flex-col">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 -mt-16 relative z-20 shadow-xl ${sector.color} bg-white group-hover:scale-110 transition-transform`}>
                    <sector.icon className="w-8 h-8" strokeWidth={2} />
                  </div>
                  <h3 className="text-3xl font-black text-secondary mb-4 tracking-tight">{sector.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8 flex-1 font-medium text-lg">{sector.desc}</p>
                  
                  <Link href={`/sectors/${sector.id}`} className="inline-flex items-center gap-3 font-black text-primary group-hover:text-secondary text-lg transition-colors">
                    اقتحم القطاع <ArrowLeft className="w-6 h-6" />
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