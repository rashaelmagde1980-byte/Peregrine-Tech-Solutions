import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ParallaxBg } from "@/components/layout/ParallaxBg";
import { Package, Smartphone, Monitor, Database } from "lucide-react";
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
      <div className="relative py-32 overflow-hidden text-white">
        <ParallaxBg 
          src={bgProductsImg} 
          opacity={0.4} 
          overlay="bg-gradient-to-r from-secondary via-secondary/95 to-secondary/80 mix-blend-multiply" 
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-glow">أنظمة مبنية للعمل الشاق.</h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto font-medium leading-relaxed">
              برمجيات جاهزة وقابلة للتخصيص الكامل، بنيناها بمعايير هندسية صارمة لتكون العمود الفقري التقني الذي تستند إليه عملياتك اليومية بثقة تامة.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-24 bg-gray-50 relative">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-white transform -skew-y-2 origin-top-left z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-10">
            {products.map((product, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white border border-gray-200 rounded-[2.5rem] p-10 hover:shadow-[0_20px_50px_rgb(0,0,0,0.06)] hover:border-primary/40 transition-all duration-300 group flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-20 h-20 bg-gray-50 text-primary border border-gray-100 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                    <product.icon className="w-10 h-10" />
                  </div>
                  <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold border border-primary/20">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="text-3xl font-black text-secondary mb-4 tracking-tight">{product.title}</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium flex-1">
                  {product.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-10 mt-auto">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-sm text-gray-700 bg-gray-100 px-3 py-1.5 rounded-lg font-bold border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link href="/contact" className="inline-flex w-full justify-center items-center gap-2 bg-secondary text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-primary transition-colors shadow-md">
                  اطلب عرضاً توضيحياً
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}