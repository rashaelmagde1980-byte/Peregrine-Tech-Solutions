import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Package, Smartphone, Monitor, Database, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import bgProductsImg from "@assets/generated_images/bg-products.jpg";

export default function Products() {
  const products = [
    {
      title: "Peregrine ERP",
      category: "نظام إدارة موارد",
      icon: Database,
      desc: "يراقب كل قرش يتحرك داخل مؤسستك ويضبط إيقاع الموظفين والمخازن بدقة متناهية. نظام متكامل يبتلع التعقيد الإداري والمحاسبي ليمنحك شاشة قيادة واحدة، مدعومة بتقارير مالية لا تقبل الخطأ.",
      tags: ["استضافة سحابية معزولة", "يدعم تعدد الفروع والشركات", "تقارير مالية صارمة"]
    },
    {
      title: "EduCore",
      category: "نظام إدارة تعليم",
      icon: Monitor,
      desc: "ليست مجرد فصول افتراضية، بل منصة تعليمية متكاملة تتابع الحضور، وتراقب الاستيعاب، وتدير المهام اليومية بآلية هندسية تحترم وقت المعلم وتشرك الطالب بفعالية عالية.",
      tags: ["منظومة تقييم تفاعلية", "بث مباشر مستقر", "بوابات مخصصة لأولياء الأمور"]
    },
    {
      title: "HealthConnect",
      category: "إدارة رعاية صحية",
      icon: Package,
      desc: "عصب المستشفيات الحديثة. ملف طبي إلكتروني صارم يربط الأطباء والمرضى والمختبرات في جزء من الثانية لقرارات أسرع، ويمنع تماماً التداخل أو الفقدان في الوصفات الطبية.",
      tags: ["سجل صحي مشفر بالكامل", "حجز وإدارة غرف ذكية", "أتمتة الوصفات للمختبر والصيدلية"]
    },
    {
      title: "Peregrine POS",
      category: "نقاط بيع ومخازن",
      icon: Smartphone,
      desc: "نقطة بيع هندسية صُممت لتعمل تحت الضغط الشديد. سريعة الاستجابة، تعمل بكفاءة تامة بدون إنترنت، وتتزامن بشكل آلي وموثوق مع السحابة فور عودة الاتصال لضمان دقة جردك.",
      tags: ["دعم العمل بدون اتصال (Offline)", "إصدار فواتير ضريبية معتمدة", "تزامن لحظي ومؤمّن"]
    }
  ];

  return (
    <PageWrapper>
      {/* Header */}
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
              <span className="text-xs font-bold tracking-widest uppercase text-white/80">منتجاتنا</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white">
              أنظمة مبنية للعمل <span className="gradient-gold">الشاق.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-medium leading-relaxed mb-10">
              برمجيات جاهزة وقابلة للتخصيص الكامل، بنيناها بمعايير هندسية صارمة لتكون العمود الفقري التقني الذي تستند إليه عملياتك اليومية بثقة تامة.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all hover:gap-4 w-full sm:w-auto">
                اطلب عرضاً توضيحياً <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link href="/sectors" className="inline-flex items-center justify-center gap-3 border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/5 transition-all w-full sm:w-auto">
                القطاعات المدعومة
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="py-24 bg-card border-t border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-10">
            {products.map((product, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-background border border-white/5 rounded-[2.5rem] p-10 hover:border-primary/30 transition-all duration-300 group flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-20 h-20 bg-white/5 text-primary border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <product.icon className="w-10 h-10" />
                  </div>
                  <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold border border-primary/20">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="text-3xl font-black text-white mb-4 tracking-tight">{product.title}</h3>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed font-medium flex-1">
                  {product.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-10 mt-auto">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-sm text-gray-300 bg-white/5 px-3 py-1.5 rounded-lg font-bold border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link href="/contact" className="inline-flex w-full justify-center items-center gap-2 bg-white/10 text-white px-6 py-4 rounded-full font-bold text-lg hover:bg-primary hover:text-primary-foreground transition-colors border border-white/5">
                  احصل على التفاصيل
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}