import type { Treatment,Dentist,Testimonial,FAQItem, Clinic } from "../types/dental";

export const TREATMENTS: Treatment[] = [
  {
    id: 'rct',
    title: 'Root Canal Treatment',
    subtitle: 'Single-Sitting Painless RCT',
    category: 'Restorative',
    duration: '45 - 60 Mins',
    painLevel: 'Zero Pain',
    description:
      'Microscope-assisted rotary endodontics to save infected natural teeth comfortably in a single sterile visit.',
    highlights: ['Electronic Apex Locator', 'Digital Rotary Instrumentation', 'Zirconia Crown Options'],
    popular: true
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    subtitle: 'Swiss Titanium & Zirconia',
    category: 'Restorative',
    duration: '30 - 45 Mins / Implant',
    painLevel: 'Zero Pain',
    description:
      '3D CBCT-guided permanent tooth replacement that looks, feels, and functions exactly like your natural teeth.',
    highlights: ['Lifetime Implant Warranty', '3D Guided Keyhole Placement', 'Immediate Loading Options'],
    popular: true
  },
  {
    id: 'aligners',
    title: 'Invisible Aligners & Braces',
    subtitle: 'Clear Digital Orthodontics',
    category: 'Cosmetic',
    duration: '30 Mins Scan',
    painLevel: 'Zero Pain',
    description:
      'Straighten crowded or gapped teeth discreetly without metal wires using custom 3D-printed transparent aligners.',
    highlights: ['3D Smile Outcome Preview', 'Removable & Comfortable', 'Zero Food Restrictions']
  },
  {
    id: 'whitening',
    title: 'Laser Teeth Whitening',
    subtitle: 'Zoom Whitening & Smile Design',
    category: 'Cosmetic',
    duration: '45 Mins',
    painLevel: 'Zero Pain',
    description:
      'Safe, enamel-friendly laser whitening and ultra-thin porcelain veneers for up to 8 shades brighter confidence.',
    highlights: ['Sensitivity-Free Formula', 'Instant Single-Visit Glow', 'Digital Smile Designing']
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    subtitle: 'Gentle Kids Dental Care',
    category: 'General',
    duration: '30 Mins',
    painLevel: 'Zero Pain',
    description:
      'Fear-free preventive care, fluoride treatments, painless fillings, and habit counseling tailored for children.',
    highlights: ['Kid-Friendly Environment', 'Pit & Fissure Sealants', 'Gentle Behavior Guidance']
  },
  {
    id: 'wisdom-tooth',
    title: 'Wisdom Tooth & Oral Surgery',
    subtitle: 'Painless Micro-Extraction',
    category: 'General',
    duration: '30 - 45 Mins',
    painLevel: 'Minimal / Local Anesthesia',
    description:
      'Atraumatic removal of impacted wisdom teeth using ultrasonic piezosurgery for faster healing and minimal swelling.',
    highlights: ['Computerized Local Anesthesia', 'PRF Accelerated Healing', '24/7 Post-Op Care Support']
  }
];

export const DENTISTS: Dentist[] = [
  {
    id: 'dr-rajesh',
    name: 'Dr. Rajesh Sharma',
    role: 'Chief Endodontist & Implantologist',
    qualifications: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    dciReg: 'DCI Reg. #A-14892',
    experience: '16+ Years Experience',
    specialtyNote:
      'Fellow in Oral Implantology with over 4,500+ successful single-sitting painless root canals and full-mouth rehabilitations.',
    initials: 'RS',
    accentColor: 'blue'
  },
  {
    id: 'dr-sneha',
    name: 'Dr. Sneha Deshmukh',
    role: 'Senior Orthodontist & Smile Designer',
    qualifications: 'BDS, MDS (Orthodontics & Dentofacial Orthopedics)',
    dciReg: 'DCI Reg. #A-19304',
    experience: '12+ Years Experience',
    specialtyNote:
      'Certified Clear Aligner Specialist & Aesthetic Dentist dedicated to digital smile makeovers and gentle pediatric care.',
    initials: 'SD',
    accentColor: 'red'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'Ananya Kulkarni',
    treatment: 'Single-Sitting Root Canal',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'I used to have severe dental anxiety, but Dr. Rajesh made my root canal completely painless. The clinic is spotless, modern, and they explained every X-ray on screen before starting.'
  },
  {
    id: 't2',
    patientName: 'Vikramaditya Joshi',
    treatment: 'Dental Implants',
    rating: 5,
    date: '1 month ago',
    comment:
      'Got two implants done at Vinayakam Dental Clinic. Transparent pricing from day one, zero hidden charges, and the crown color matches my real teeth seamlessly.'
  },
  {
    id: 't3',
    patientName: 'Meera Nair',
    treatment: 'Invisible Aligners',
    rating: 5,
    date: '3 weeks ago',
    comment:
      'Dr. Sneha showed me a 3D simulation of my future smile on the very first visit. Six months into my aligners and my confidence has skyrocketed!'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Are root canal and wisdom tooth treatments truly painless?',
    answer:
      'Yes. We use topical numbing gels combined with computer-assisted local anesthesia and rotary micro-instruments. Most patients report feeling zero pain during the procedure and return to normal activities the same day.'
  },
  {
    id: 'faq-2',
    question: 'What sterilization and hygiene protocols do you follow?',
    answer:
      'Patient safety is our highest priority. Every reusable instrument undergoes ultrasonic cleaning followed by sealed pouch sterilization in a European Class-B Autoclave with biological spore testing. Disposable items are discarded immediately after single use.'
  },
  {
    id: 'faq-3',
    question: 'What are your clinic timings and do you handle dental emergencies?',
    answer:
      'We are open Monday to Saturday from 10:00 AM to 8:00 PM, and on Sundays by prior appointment. For acute toothaches, broken teeth, or swelling, we reserve daily emergency slots—simply call our emergency helpline.'
  },
  {
    id: 'faq-4',
    question: 'Do you offer 0% EMI or flexible payment plans for implants and aligners?',
    answer:
      'Yes! We provide clear upfront treatment estimates before beginning any procedure, along with 0% interest EMI options on major treatments like dental implants, full-mouth crowns, and invisible aligners.'
  }
];
export const clinicData:Clinic = {
    name: 'Revival',
    location: 'IVY Botnica,wagholi',
    phone:
      '9856125672'
  }