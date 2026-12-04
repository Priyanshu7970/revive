import { ActivityIcon, ArrowRight, CheckCircle2, Clock, HeartPulse, ShieldCheck, Sparkles, Zap } from "lucide-react";
import type { Treatment, TreatmentCategory } from "../types/dental";

export interface TreatmentsSectionProps {
  treatments: Treatment[];
  selectedCategory: TreatmentCategory;
  onSelectCategory: (category: TreatmentCategory) => void;
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  treatments,
  selectedCategory,
  onSelectCategory,
  onOpenBooking
}) => {
  const filteredTreatments =
    selectedCategory === 'All'
      ? treatments
      : treatments.filter((item) => item.category === selectedCategory);

  return (
    <section id="treatments" className="py-20 sm:py-28 bg-slate-50/80 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-100/80 text-[#0B4EA2]">
            <Zap className="w-3.5 h-3.5" />
            Specialized Clinical Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Comprehensive Dental Treatments Under One Roof
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            From gentle preventive checkups to advanced Swiss implants and invisible aligners,
            every procedure is engineered for maximum comfort.
          </p>
        </div>

        <div className="flex justify-center mt-9 mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
            {(['All', 'General', 'Cosmetic', 'Restorative'] as TreatmentCategory[]).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => onSelectCategory(category)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B4EA2] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  {category === 'All' ? `All Treatments (${treatments.length})` : `${category} Dentistry`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredTreatments.map((treatment) => (
            <div
              key={treatment.id}
              className="group bg-white rounded-3xl border border-slate-200/90 p-7 shadow-xs hover:shadow-[0_20px_40px_rgba(15,23,42,0.07)] hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 flex flex-col justify-between relative"
            >
              {treatment.popular && (
                <span className="absolute top-6 right-6 px-3 py-1 rounded-full text-[11px] font-extrabold bg-red-50 text-[#D92626] border border-red-200/80">
                  Most Requested
                </span>
              )}

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#0B4EA2] group-hover:bg-[#0B4EA2] group-hover:text-white transition-colors flex items-center justify-center">
                    {treatment.category === 'Restorative' && <ActivityIcon className="w-6 h-6" />}
                    {treatment.category === 'Cosmetic' && <Sparkles className="w-6 h-6" />}
                    {treatment.category === 'General' && <HeartPulse className="w-6 h-6" />}
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    {treatment.category}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-950 group-hover:text-[#0B4EA2] transition-colors">
                  {treatment.title}
                </h3>
                <p className="text-xs font-bold text-[#D92626] mt-0.5">{treatment.subtitle}</p>

                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-[#0B4EA2]" />
                    {treatment.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {treatment.painLevel}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mt-4">{treatment.description}</p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {treatment.highlights.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#0B4EA2] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onOpenBooking(`${treatment.title} (${treatment.subtitle})`)}
                  className="w-full py-3.5 px-4 rounded-2xl text-sm font-bold text-[#0B4EA2] bg-[#EFF6FF] group-hover:bg-[#0B4EA2] group-hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book This Treatment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};