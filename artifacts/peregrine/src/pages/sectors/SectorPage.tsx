import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useParams, Link, useLocation } from "wouter";
import { SECTORS_DATA } from "./SectorsHub";
import { ArrowRight, CheckCircle2, Target, Zap } from "lucide-react";

// Mock detailed content for each sector with punchier copy
const SECTOR_DETAILS: Record<string, { subtitle: string, features: string[], stats: string, overview: string }> = {
  "education": {
    subtitle: "ثورة في صميم المعرفة",
    overview: "التعليم التقليدي انتهى. في بيريجرين، نصنع منصات تعليمية هجومية تمزق جمود الفصول الدراسية وتدفع الطلاب نحو استيعاب استثنائي. أنظمة ترصد وتراقب وتحلل الأداء بدقة جراحية لا تترك مجالاً للتراجع.",
    features: ["أنظمة LMS مدمرة للروتين", "فصول افتراضية تخترق المسافات", "ذكاء اصطناعي يفترس التأخر الدراسي", "بوابات أولياء أمور فورية"],
    stats: "ارتفاع مخيف بنسبة 40% في معدلات التفاعل الطلابي باستخدام ترسانتنا التعليمية."
  },
  "health": {
    subtitle: "تكنولوجيا لا تعرف الخطأ",
    overview: "في قطاع الصحة، الخطأ يعني حياة. تكنولوجيتنا مصممة لتكون معصومة ومطلقة الدقة. نوفر أنظمة طبية فائقة السرعة تضع ملفات المرضى والأطباء والمختبرات في شاشة واحدة تنقذ الوقت والأرواح.",
    features: ["سجلات صحية (EHR) لا تُخترق", "تحكم صارم في إدارة الصيدليات", "جدولة مواعيد تسحق الطوابير", "تطبيب عن بعد عالي الدقة"],
    stats: "تقليص زمن الانتظار بنسبة 60% لمرضى المستشفيات التي تعمل بأنظمتنا."
  },
  "management": {
    subtitle: "قبضة حديدية على عملياتك",
    overview: "الشركات الكبرى لا تُدار بالحظ، بل بأنظمة عنيفة. منصات الـ ERP والـ CRM التي نصممها تقتلع العشوائية من جذورها وتمنحك سيطرة دكتاتورية على الموارد البشرية، سلاسل الإمداد، والأموال في لوحة واحدة.",
    features: ["أتمتة شاملة تذبح الإجراءات اليدوية", "تقارير مالية حية وبلا رحمة", "إدارة سلاسل إمداد صارمة", "سيطرة كاملة على الموارد البشرية"],
    stats: "استعادة مئات الساعات التشغيلية المهدورة شهرياً وتحويلها لأرباح مباشرة."
  },
  "cybersecurity": {
    subtitle: "حصون لا تقهر",
    overview: "الأمان العادي هو وهم. في بيريجرين، نبني جدراناً نارية هجومية وحلولا استباقية تفترس الفيروسات وتكسر محاولات الاختراق قبل أن تلامس خوادمك. نحن نحول بنيتك التحتية إلى قلعة لا تُمس.",
    features: ["مراكز SOC ترصد وتدمر التهديدات", "اختبارات اختراق أخلاقية شرسة", "تشفير بيانات بمقاييس عسكرية", "بروتوكولات طوارئ للتعافي الفوري"],
    stats: "صفر اختراقات لعملائنا في القطاع المالي بفضل دفاعاتنا الفولاذية."
  },
  "smart-solutions": {
    subtitle: "مصانع ومدن تنطق لغة المستقبل",
    overview: "نجعل الجماد يتحرك ويراقب. إنترنت الأشياء (IoT) لدينا يربط الآلات بخوارزميات تدير المصانع والمباني بشكل ذاتي ومستقل، مما يقصي الأعطال المفاجئة ويحكم السيطرة على استهلاك الطاقة.",
    features: ["تتبع أسطول لا يرحم الكيلومترات", "مراقبة آلية حية لظروف التخزين", "تحكم ذكي يسحق هدر الطاقة", "صيانة تنبؤية تقتل الأعطال قبل ولادتها"],
    stats: "خفض استهلاك طاقة المباني الذكية بنسبة مرعبة تصل إلى 30%."
  },
  "ai": {
    subtitle: "عقول رقمية تهيمن على البيانات",
    overview: "البيانات الخرساء لا تصنع أرباحاً. نحن نطلق العنان لنماذج ذكاء اصطناعي متوحشة تلتهم البيانات السابقة لتبصق لك قرارات مستقبلية دقيقة، محولة التكهنات إلى سيطرة مطلقة على اتجاهات السوق.",
    features: ["تحليلات تنبؤية تحرق الغموض المستقبلي", "خدمة عملاء روبوتية لا تنام ولا تخطئ", "تفريغ مستندات OCR بسرعة الضوء", "محركات توصية تجبر العميل على الشراء"],
    stats: "انفجار في المبيعات بمتوسط 25% مع محركات التوصية المعززة بخوارزمياتنا."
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
      <div className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={sector.image} alt={sector.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 pt-20">
          <Link href="/sectors" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors font-bold uppercase tracking-wider text-sm">
            <ArrowRight className="w-5 h-5" /> تراجع لساحات القطاعات
          </Link>
          <div className="flex items-center gap-6 mb-6">
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${sector.color} bg-white shadow-2xl`}>
              <Icon className="w-10 h-10" />
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">{sector.title}</h1>
          </div>
          <p className="text-2xl md:text-3xl text-accent font-black drop-shadow-md">{details.subtitle}</p>
        </div>
      </div>

      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-12 gap-16 lg:gap-24">
            
            <div className="md:col-span-8 space-y-16">
              <section>
                <h2 className="text-4xl font-black text-secondary mb-8 flex items-center gap-3">
                  <Zap className="w-8 h-8 text-primary" /> عقيدة العمل
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed font-medium">
                  {details.overview}
                </p>
              </section>

              <section>
                <h2 className="text-4xl font-black text-secondary mb-8 flex items-center gap-3">
                  <Target className="w-8 h-8 text-primary" /> الترسانة التقنية
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {details.features.map((feature, idx) => (
                    <div key={idx} className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 flex items-center gap-4 hover:border-primary/50 transition-colors">
                      <CheckCircle2 className="w-8 h-8 text-accent shrink-0" />
                      <span className="font-black text-secondary text-xl">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="md:col-span-4">
              <div className="bg-secondary text-white p-10 rounded-[2.5rem] sticky top-28 shadow-2xl border-4 border-primary">
                <h3 className="text-3xl font-black mb-6">النتيجة الحتمية</h3>
                <p className="text-xl text-white/90 leading-relaxed mb-10 border-r-4 border-accent pr-6 font-bold">
                  {details.stats}
                </p>
                <Link href="/contact" className="block w-full bg-primary hover:bg-white hover:text-secondary text-white text-center font-black py-5 text-xl rounded-xl transition-colors shadow-lg">
                  اطلب هذه القوة فوراً
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}