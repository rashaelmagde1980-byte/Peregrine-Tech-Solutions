import React, { useState } from "react";
import { MessageCircleQuestion, X, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "ما هي الخدمات التي تقدمها بيريجرين؟",
    a: "نقدم حلولاً تقنية متكاملة، وأنظمة لإدارة الأعمال، وحلولاً ذكية للمشكلات المعقدة، بالإضافة لخدمات متخصصة في الذكاء الاصطناعي والأمن السيبراني."
  },
  {
    q: "كيف يمكنني طلب خدمة أو منتج؟",
    a: "يمكنك التواصل معنا مباشرة عبر صفحة 'تواصل معنا' أو الاتصال برقم الشركة الموحد 01558387387 لترتيب اجتماع استشاري."
  },
  {
    q: "هل توفرون حلولاً مخصصة لقطاع الصحة؟",
    a: "نعم، لدينا أنظمة متخصصة لإدارة المستشفيات والعيادات، وحلول تقنية تعتمد على الذكاء الاصطناعي لتحليل البيانات الطبية."
  },
  {
    q: "ما الذي يميز بيريجرين عن غيرها؟",
    a: "نتميز بالسرعة والدقة (كصقر البيريجرين)، والاعتماد على أحدث التقنيات لتقديم حلول مبتكرة وليست مجرد قوالب جاهزة."
  },
  {
    q: "هل تعملون مع المؤسسات التعليمية؟",
    a: "بالتأكيد، نوفر منصات تعليمية ذكية، وأنظمة لإدارة المدارس والجامعات، وحلول تعزز من تجربة التعلم عن بعد."
  }
];

export function FaqWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 left-6 z-50 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        aria-label="الأسئلة الشائعة"
      >
        <MessageCircleQuestion className="w-7 h-7" />
      </button>

      {/* Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-6 z-50 w-[calc(100vw-3rem)] md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col"
            style={{ maxHeight: "calc(100vh - 6rem)" }}
          >
            {/* Header */}
            <div className="bg-primary p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircleQuestion className="w-5 h-5" />
                <h3 className="font-bold">أسئلة سريعة</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 overflow-y-auto" style={{ maxHeight: "400px" }}>
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                مرحباً بك في بيريجرين. كيف يمكننا مساعدتك اليوم؟ إليك بعض الإجابات السريعة.
              </p>
              
              <div className="space-y-2">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border border-gray-100 rounded-lg overflow-hidden">
                    <button
                      className="w-full p-3 text-right bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between font-semibold text-sm text-gray-800"
                      onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    >
                      <span>{faq.q}</span>
                      {openIndex === idx ? (
                        <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                      )}
                    </button>
                    <AnimatePresence>
                      {openIndex === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-3 pb-3 pt-1 text-sm text-gray-600 bg-gray-50"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
              <a href="/contact" className="text-sm font-semibold text-primary hover:underline">
                لم تجد إجابتك؟ تواصل معنا
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}