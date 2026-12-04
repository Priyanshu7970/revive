import React, { useState } from 'react';
import { Star, ChevronDown } from 'lucide-react';
import type { Testimonial, FAQItem } from '../types/dental';
export interface TestimonialsAndFaqSectionProps {
  testimonials: Testimonial[];
  faqs: FAQItem[];
}

export const TestimonialsAndFaq: React.FC<TestimonialsAndFaqSectionProps> = ({
  testimonials,
  faqs
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? '');

  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
            4.9★ Rated Patient Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Loved by Patients Across Generations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="bg-slate-50/80 rounded-3xl p-7 border border-slate-200/80 flex flex-col justify-between hover:bg-white hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-slate-400">{review.date}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <div>
                  <div className="text-sm font-extrabold text-slate-950">{review.patientName}</div>
                  <div className="text-xs font-bold text-[#0B4EA2]">{review.treatment}</div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                  Verified Visit
                </span>
              </div>
            </div>
          ))}
        </div>

        <div id="faq" className="max-w-3xl mx-auto">
          <div className="text-center space-y-2 mb-8">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-50 text-[#0B4EA2]">
              Have Questions?
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-[#0B4EA2] bg-[#EFF6FF]/40 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-sm sm:text-base text-slate-950">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0B4EA2] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-blue-100/80 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};