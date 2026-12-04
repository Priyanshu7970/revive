import { Logo } from "./Logo";
import React from 'react';
import { Clock, Calendar, MapPin, Phone, Mail } from 'lucide-react';
import { clinicData } from "../data/dataDental";

export const FooterSection: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
          <div className="space-y-4">
            <div className="bg-white inline-block px-3.5 py-2 rounded-2xl">
              <Logo compact />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Dedicated to ethical, painless, and technology-driven dental care for children,
              adults, and seniors.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#treatments" className="hover:text-white transition-colors">
                  Dental Treatments
                </a>
              </li>
              <li>
                <a href="#smile-preview" className="hover:text-white transition-colors">
                  Digital Smile Preview
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Sterilization & Technology
                </a>
              </li>
              <li>
                <a href="#specialists" className="hover:text-white transition-colors">
                  Our MDS Specialists
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQs & EMI Options
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Clinic Hours
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Mon – Sat: 10:00 AM – 8:00 PM</div>
                  <div className="text-xs text-slate-400">All treatments & walk-ins</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#F87171] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Sunday: By Prior Appointment</div>
                  <div className="text-xs text-slate-400">Emergency & scheduled slots</div>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Visit Our Clinic
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F87171] shrink-0 mt-1" />
                <span>
                    { clinicData.location }
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <a href= { `tel:${ clinicData.phone }`} className="hover:text-white">
                  { clinicData.phone }
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <a href="mailto:care@revivaldental.com" className="hover:text-white">
                  care@{ clinicData.name }dental.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} { clinicData.name } Dental Clinic. All rights reserved.</p>
          <p>DCI Compliant Practice • 100% Class-B Sterilized Environment</p>
        </div>
      </div>
    </footer>
  );
};