import React from 'react';
import { Phone, Calendar, ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { clinicData } from '../data/dataDental';

export interface NavbarProps {
  scrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenBooking: (treatmentTitle?: string) => void;
}
export const Navbar: React.FC<NavbarProps> = ({
  scrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenBooking
}) => {
  const navLinks = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Smile Preview', href: '#smile-preview' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Specialists', href: '#specialists' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgb(15,23,42,0.06)] border-b border-slate-200/70 py-2.5'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-100 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B4EA2] rounded-xl">
          <Logo />
        </a>

        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-sm font-semibold text-slate-600 hover:text-[#0B4EA2] hover:bg-white hover:shadow-xs transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+919823012345"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold bg-red-50/90 text-[#D92626] border border-red-200/80 hover:bg-[#D92626] hover:text-white transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D92626] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D92626]"></span>
            </span>
            <Phone className="w-3.5 h-3.5" />
            <span>Emergency:  { clinicData.phone } </span>
          </a>

          <button
            onClick={() => onOpenBooking()}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-linear-to-r from-[#0B4EA2] to-[#083B7E] hover:from-[#083B7E] hover:to-[#062B5C] shadow-md shadow-blue-900/20 hover:shadow-lg transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Visit</span>
            <ArrowUpRight className="w-4 h-4 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="tel:+919823012345"
            aria-label="Emergency Call"
            className="p-2.5 rounded-full bg-red-50 text-[#D92626] border border-red-200"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 px-4 pt-3 pb-5 space-y-3 shadow-2xl">
          <div className="flex flex-col space-y-1 text-base font-semibold text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EFF6FF] hover:text-[#0B4EA2]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => onOpenBooking()}
              className="w-full py-3 rounded-xl font-bold text-white bg-[#0B4EA2] flex items-center justify-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Now</span>
            </button>
            <a
              href="tel:+919823012345"
              className="w-full py-2.5 rounded-xl font-bold text-[#D92626] bg-red-50 border border-red-200 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Emergency Care:  { clinicData.phone }</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};