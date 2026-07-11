import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useParams, Link, useLocation } from "wouter";
import { SECTORS_DATA } from "./SectorsHub";
import { ArrowRight, CheckCircle2 } from "lucide-react";

// Mock detailed content for each sector
const SECTOR_DETAILS: Record<string, { subtitle: string, features: string[], stats: string, overview: string }> = {
  "education": {
    subtitle: "مستقبل التعليم يبدأ من هنا",
    overview: "نقدم في بيريجرين منصات تعليمية شاملة تربط المعلم بالطالب والإدارة، مع أدوات تحليل دقيقة لمستوى الاستيعاب والمشاركة. نهدف إلى خلق بيئة تعليمية رقمية لا تقل كفاءة عن التعليم الحضوري.",
    features: ["نظام إدارة التعلم (LMS)", "فصول افتراضية مدمجة", "تتبع أداء ومستوى الطلاب الذكي", "بوابات أولياء الأمور"],
    stats: "تحسن بنسبة 40% في مشاركة الطلاب عبر استخدام منصاتنا المخصصة."
  },
  "health": {
    subtitle: "رعاية صحية أذكى لمرضى أصحاء",
    overview: "تكنولوجيا القطاع الصحي تتطلب الدقة والسرعة. نوفر أنظمة متكاملة للمستشفيات تقلل الأخطاء البشرية وتسرع من عملية التشخيص وتقديم الرعاية.",
    features: ["السجلات الطبية الإلكترونية (EHR)", "أنظمة إدارة الصيدليات", "جدولة المواعيد الذكية", "التطبيب عن بعد"],
    stats: "تقليل وقت الانتظار للمرضى بنسبة 60% مع أنظمة الجدولة الذكية."
  },
  "management": {
    subtitle: "سيطرة كاملة على عملياتك",
    overview: "الشركات الكبرى تحتاج لأدوات كبرى. أنظمتنا الإدارية (ERP و CRM) مصممة لتكون القلب النابض لمؤسستك، لتربط المبيعات، المحاسبة، والموارد البشرية في شاشة واحدة.",
    features: ["أتمتة العمليات الروتينية", "تقارير مالية لحظية", "إدارة سلاسل الإمداد", "إدارة الموارد البشرية (HRMS)"],
    stats: "توفير مئات الساعات المهدورة شهرياً بفضل الأتمتة."
  },
  "cybersecurity": {
    subtitle: "حصن رقمي منيع لبياناتك",
    overview: "في عالم متصل، الأمان ليس رفاهية بل ضرورة. بيريجرين توفر حلولاً استباقية لرصد التهديدات قبل وصولها إلى خوادمك، مع خطط تعافي سريعة في حالات الطوارئ.",
    features: ["مركز عمليات الأمان (SOC)", "اختبارات الاختراق الدورية", "تشفير البيانات الحساسة", "تدريب الموظفين على الوعي الأمني"],
    stats: "حماية 100% ضد هجمات الفدية لعملائنا في القطاع المالي."
  },
  "smart-solutions": {
    subtitle: "مدن ومصانع تتحدث لغة البيانات",
    overview: "نربط الأجهزة بالأنظمة لتكوين شبكة من إنترنت الأشياء (IoT) قادرة على المراقبة، التنبيه، والتدخل التلقائي في المصانع، المخازن، والمباني الذكية.",
    features: ["أنظمة التتبع اللحظي للأسطول", "مراقبة درجة الحرارة والرطوبة آلياً", "التحكم الذكي بالطاقة للمباني", "الصيانة التنبؤية للمعدات"],
    stats: "تخفيض استهلاك الطاقة بنسبة تصل إلى 30% للمباني المجهزة بأنظمتنا."
  },
  "ai": {
    subtitle: "الذكاء الذي يحول البيانات إلى قرارات",
    overview: "البيانات بلا تحليل هي مجرد أرقام. بيريجرين تستخدم نماذج تعلم الآلة المتقدمة لتحليل بياناتك السابقة وتوقع اتجاهات السوق المستقبلية بدقة متناهية.",
    features: ["تحليل البيانات التنبؤي", "روبوتات المحادثة الذكية لخدمة العملاء", "التعرف الآلي على المستندات (OCR)", "محركات التوصية للتجارة الإلكترونية"],
    stats: "زيادة في المبيعات بمتوسط 25% بفضل دقة محركات التوصية المدعومة بالذكاء الاصطناعي."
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
      <div className="relative min-h-[50vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={sector.image} alt={sector.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-secondary/90 mix-blend-multiply" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 pt-20">
          <Link href="/sectors" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors">
            <ArrowRight className="w-4 h-4" /> العودة للقطاعات
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${sector.color} bg-white shadow-xl`}>
              <Icon className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">{sector.title}</h1>
          </div>
          <p className="text-xl text-primary font-bold">{details.subtitle}</p>
        </div>
      </div>

      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-12 gap-12">
            
            <div className="md:col-span-8 space-y-12">
              <section>
                <h2 className="text-3xl font-bold text-secondary mb-6">نظرة عامة على القطاع</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {details.overview}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-bold text-secondary mb-6">الحلول التقنية المقدمة</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {details.features.map((feature, idx) => (
                    <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex items-start gap-4">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <span className="font-bold text-secondary text-lg">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="md:col-span-4">
              <div className="bg-primary text-white p-8 rounded-3xl sticky top-28 shadow-2xl">
                <h3 className="text-2xl font-bold mb-4">أثر التقنية</h3>
                <p className="text-lg text-white/90 leading-relaxed mb-8 border-r-4 border-accent pr-4">
                  {details.stats}
                </p>
                <Link href="/contact" className="block w-full bg-white text-primary text-center font-bold py-4 rounded-xl hover:bg-gray-50 transition-colors">
                  احجز استشارة لهذا القطاع
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}