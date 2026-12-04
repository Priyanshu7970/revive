
export type TreatmentCategory = 'All' | 'General' | 'Cosmetic' | 'Restorative';
export interface Treatment {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<TreatmentCategory, 'All'>;
  duration: string;
  painLevel: 'Zero Pain' | 'Minimal / Local Anesthesia';
  description: string;
  highlights: string[];
  popular?: boolean;
}

export interface Dentist {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  dciReg: string;
  experience: string;
  specialtyNote: string;
  initials: string;
  accentColor: 'blue' | 'red';
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  rating: number;
  date: string;
  comment: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  timeSlot: 'Morning (10 AM - 1 PM)' | 'Afternoon (1 PM - 5 PM)' | 'Evening (5 PM - 8 PM)';
  notes: string;
}

export interface ConfirmedBooking extends BookingFormData {
  bookingId: string;
  createdAt: string;
}

export type Clinic =  {
   name: string;
   phone: string;
   location: string;
}