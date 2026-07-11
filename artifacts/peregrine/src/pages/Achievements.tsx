import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Trophy, Users, Globe, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Achievements() {
  const stats = [
    { icon: Trophy, value: "+50", label: "مشروع ناجح", suffix: "" },
    { icon: Users, value: "+200", label: "عميل يثق بنا", suffix: "" },
    { icon: Globe, value: "12", label: "دولة نعمل بها", suffix: "" },
    { icon: Zap, value: "99.9%", label: "وقت التشغيل", suffix: "%" }
  ];

  return (
    <PageWrapper>
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">إنجازاتنا</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            أرقامنا تتحدث عن التزامنا بالتميز. نفخر بما حققناه مع شركائنا وعملائنا.
          </p>
        </div>
      </div>

      {/* Stats Counters */}
      <div className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center text-white"
              >
                <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-4xl md:text-5xl font-extrabold mb-2" dir="ltr">{stat.value}</h3>
                <p className="text-white/80 font-medium text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline / Highlights */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-secondary text-center mb-16">محطات بارزة في مسيرتنا</h2>
          
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            
            {[
              { year: "2023", title: "إطلاق نظام إدارة المستشفيات", desc: "تم تطبيق النظام في 10 مستشفيات كبرى بنجاح." },
              { year: "2022", title: "التوسع الإقليمي", desc: "افتتاح مكاتبنا الجديدة والبدء في تقديم خدماتنا في دول الخليج." },
              { year: "2021", title: "شراكات استراتيجية", desc: "عقد شراكات مع كبرى شركات التقنية العالمية لتقديم حلول سحابية متقدمة." },
              { year: "2020", title: "الانطلاقة كالصقر", desc: "تأسيس بيريجرين برؤية واضحة لتقديم حلول تقنية رائدة." }
            ].map((item, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <span className="font-bold text-accent mb-1 block">{item.year}</span>
                  <h4 className="text-xl font-bold text-secondary mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
            
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}