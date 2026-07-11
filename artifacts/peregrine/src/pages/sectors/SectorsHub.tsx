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

export const SECTORS_DATA = [
  { 
    id: "education", 
    title: "قطاع التعليم", 
    icon: GraduationCap,
    desc: "أنظمة ذكية لإدارة المدارس والجامعات، منصات تعليم إلكتروني تفاعلية، وتحليلات أداء الطلاب.", 
    color: "bg-blue-50 text-blue-600",
    image: "/attached_assets/generated_images/sector-education.jpg"
  },
  { 
    id: "health", 
    title: "قطاع الصحة", 
    icon: Stethoscope,
    desc: "حلول تقنية للرعاية الصحية وإدارة المستشفيات، السجلات الطبية الإلكترونية، وحجز المواعيد الآلي.", 
    color: "bg-teal-50 text-teal-600",
    image: "/attached_assets/generated_images/sector-health.jpg"
  },
  { 
    id: "management", 
    title: "قطاع الإدارة", 
    icon: Briefcase,
    desc: "منصات متكاملة لإدارة الموارد البشرية والمالية، تخطيط الموارد (ERP)، وأتمتة العمليات اليومية.", 
    color: "bg-purple-50 text-purple-600",
    image: "/attached_assets/generated_images/sector-management.jpg"
  },
  { 
    id: "cybersecurity", 
    title: "الأمن السيبراني", 
    icon: ShieldAlert,
    desc: "حماية متقدمة للبنية التحتية الرقمية، منع الاختراقات، تأمين البيانات الحساسة، واختبارات الاختراق.", 
    color: "bg-slate-50 text-slate-800",
    image: "/attached_assets/generated_images/sector-cyber.jpg"
  },
  { 
    id: "smart-solutions", 
    title: "الحلول الذكية", 
    icon: Cpu,
    desc: "إنترنت الأشياء (IoT)، أتمتة العمليات الصناعية والمباني، والمراقبة الذكية لبيئة العمل.", 
    color: "bg-orange-50 text-orange-600",
    image: "/attached_assets/generated_images/sector-smart.jpg"
  },
  { 
    id: "ai", 
    title: "الذكاء الاصطناعي", 
    icon: BrainCircuit,
    desc: "تحليل البيانات المعقدة، تعلم الآلة لدعم اتخاذ القرار، وروبوتات المحادثة لخدمة العملاء.", 
    color: "bg-indigo-50 text-indigo-600",
    image: "/attached_assets/generated_images/sector-ai.jpg"
  }
];

export default function SectorsHub() {
  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">القطاعات التي نخدمها</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            نقدم حلولاً متخصصة مصممة بعناية لتلبية التحديات الفريدة لكل قطاع، مما يضمن كفاءة أعلى ونتائج أسرع.
          </p>
        </div>
      </div>

      <div className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SECTORS_DATA.map((sector, idx) => (
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors z-10" />
                  <img src={sector.image} alt={sector.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 -mt-14 relative z-20 shadow-lg ${sector.color} bg-white`}>
                    <sector.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary mb-3">{sector.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6 flex-1">{sector.desc}</p>
                  
                  <Link href={`/sectors/${sector.id}`} className="inline-flex items-center gap-2 font-bold text-primary group-hover:text-secondary transition-colors">
                    اكتشف حلولنا <ArrowLeft className="w-5 h-5" />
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