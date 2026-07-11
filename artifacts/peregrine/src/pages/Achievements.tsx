import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Trophy, Users, Globe, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Achievements() {
  const stats = [
    { icon: Trophy, value: "+50", label: "انتصار رقمي", suffix: "" },
    { icon: Users, value: "+200", label: "شريك مهيمن", suffix: "" },
    { icon: Globe, value: "12", label: "دولة نكتسحها", suffix: "" },
    { icon: Zap, value: "99.9%", label: "صلابة التشغيل", suffix: "%" }
  ];

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl mix-blend-screen" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">أرقام تسحق التوقعات</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">
            النجاح الحقيقي لا يُقاس بالكلمات، بل بالأرقام التي تهز الأسواق. هذه سجلات انتصاراتنا مع من وثقوا بـ بيريجرين.
          </p>
        </div>
      </div>

      {/* Stats Counters */}
      <div className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: "spring" }}
                className="text-center text-white"
              >
                <div className="w-20 h-20 mx-auto bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <stat.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-5xl md:text-6xl font-black mb-3 drop-shadow-md" dir="ltr">{stat.value}</h3>
                <p className="text-white/90 font-bold text-xl">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline / Highlights */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-black text-secondary text-center mb-20 tracking-tight">مسار الهيمنة</h2>
          
          <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-primary/10 before:via-primary before:to-primary/10">
            
            {[
              { year: "2023", title: "اكتساح القطاع الصحي", desc: "نظام إدارة المستشفيات الخاص بنا يصبح العصب المركزي لـ 10 مستشفيات كبرى بضربة واحدة." },
              { year: "2022", title: "التمدد الجغرافي العنيف", desc: "افتتاح مراكز عملياتنا واختراق أسواق الخليج العربي بأنظمة تقنية لا ترحم." },
              { year: "2021", title: "تحالفات استراتيجية ضخمة", desc: "عقدنا تحالفات حاسمة مع عمالقة التقنية لنقدم بنى سحابية قادرة على تحمل أعتى الضغوط." },
              { year: "2020", title: "الانقضاض الأول للصقر", desc: "ولادة بيريجرين برؤية مفادها التدمير الخلاق للأنظمة المتهالكة وبناء تقنية تفرض سيطرتها." }
            ].map((item, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-14 h-14 rounded-full border-4 border-white bg-primary text-white shadow-xl shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 group-hover:scale-125 transition-transform">
                  <Zap className="w-6 h-6" />
                </div>
                <div className="w-[calc(100%-5rem)] md:w-[calc(50%-3rem)] bg-gray-50 hover:bg-white p-8 rounded-3xl border-2 border-gray-100 hover:border-primary/50 shadow-sm hover:shadow-2xl transition-all duration-300">
                  <span className="font-black text-accent text-2xl mb-2 block">{item.year}</span>
                  <h4 className="text-2xl font-black text-secondary mb-3">{item.title}</h4>
                  <p className="text-gray-600 text-lg font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
            
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}