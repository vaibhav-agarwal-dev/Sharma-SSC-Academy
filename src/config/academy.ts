export type CourseOption = 'SSC CGL' | 'Banking' | 'Railway';
export type DemoTimeSlot = '10:00 AM' | '12:00 PM' | '4:00 PM';

export interface CourseItem {
  id: string;
  title: string;
  enquiryValue: CourseOption;
  fee: string;
  duration: string;
  morningBatch: string;
  eveningBatch: string;
  summary: string;
  image: string;
  imageAlt: string;
  iconKey: 'target' | 'landmark' | 'train';
}

export interface FacultyDemoItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  focusArea: string;
  description: string;
}

export interface ResultDemoItem {
  id: string;
  initials: string;
  label: string;
  exam: string;
  cohort: string;
  highlight: string;
  scoreLabel: string;
}

export interface TestimonialDemoItem {
  id: string;
  initials: string;
  author: string;
  track: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ACADEMY_INFO = {
  name: 'Sharma SSC Academy',
  location: 'Jaipur, Rajasthan, India',
  shortLocation: 'Jaipur, Rajasthan',
  phoneDisplay: '+91 00000 00000 (Demo Placeholder)',
  emailDisplay: 'demo@sharmasscacademy.example (Demo Placeholder)',
  whatsappMessage: 'Hello Sharma SSC Academy, I would like to know more about your courses.',
  demoSessionDuration: '45-minute demo session',
  demoSlots: ['10:00 AM', '12:00 PM', '4:00 PM'] as DemoTimeSlot[],
};

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_classroom_jaipur_1797692121230.jpg',
  alt: 'Indian competitive exam classroom session led by faculty in Jaipur',
};

export const ABOUT_MEDIA = {
  image: '/src/assets/images/about_study_mentoring_1797692121646.jpg',
  alt: 'Faculty mentor guiding students through structured exam study materials',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Contact', href: '#contact' },
] as const;

export const TRUST_STRIP_ITEMS = [
  'SSC CGL Preparation',
  'Banking Preparation',
  'Railway Preparation',
  'Regular Mock Tests',
] as const;

export const COURSES: CourseItem[] = [
  {
    id: 'ssc-cgl',
    title: 'SSC CGL',
    enquiryValue: 'SSC CGL',
    fee: '₹8,000',
    duration: '6 Months',
    morningBatch: '8:00 AM',
    eveningBatch: '5:00 PM',
    summary:
      'Structured six-month classroom track for SSC CGL preparation with regular mock tests and focused revision.',
    image: '/src/assets/images/course_ssc_cgl_1797692119707.jpg',
    imageAlt: 'Study desk with neatly stacked books and geometry notes for SSC CGL preparation',
    iconKey: 'target',
  },
  {
    id: 'banking',
    title: 'Banking',
    enquiryValue: 'Banking',
    fee: '₹7,000',
    duration: '5 Months',
    morningBatch: '8:00 AM',
    eveningBatch: '5:00 PM',
    summary:
      'Five-month preparation course tailored for Banking examinations with structured practice sets and faculty guidance.',
    image: '/src/assets/images/course_banking_prep_1797692121902.jpg',
    imageAlt: 'Focused student writing notes next to quantitative practice sheets for Banking exams',
    iconKey: 'landmark',
  },
  {
    id: 'railway',
    title: 'Railway',
    enquiryValue: 'Railway',
    fee: '₹6,000',
    duration: '4 Months',
    morningBatch: '8:00 AM',
    eveningBatch: '5:00 PM',
    summary:
      'Focused four-month preparation program for Railway examinations featuring mock test practice and doubt resolution.',
    image: '/src/assets/images/course_railway_prep_1797692123033.jpg',
    imageAlt: 'Exam practice sheets, stopwatch timer, and ruler arranged for Railway test preparation',
    iconKey: 'train',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Structured Study Plans',
    description: 'Clear syllabus pacing across SSC CGL, Banking, and Railway preparation tracks.',
  },
  {
    title: 'Regular Mock Tests',
    description: 'Consistent practice sessions designed to build confidence and exam familiarity.',
  },
  {
    title: 'Personalised Guidance',
    description: 'Supportive faculty attention to resolve doubts and keep preparation on schedule.',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    key: 'faculty',
    title: 'Experienced Faculty',
    description:
      'Classroom instruction focused on clear fundamentals and disciplined exam preparation.',
  },
  {
    key: 'material',
    title: 'Structured Study Material',
    description:
      'Well-organised notes and topic-wise practice sets supporting steady revision.',
  },
  {
    key: 'mocks',
    title: 'Regular Mock Tests',
    description:
      'Scheduled practice examinations to build speed, accuracy, and confidence.',
  },
  {
    key: 'guidance',
    title: 'Personalised Guidance',
    description:
      'Focused academic check-ins to help learners identify priority areas early.',
  },
  {
    key: 'doubts',
    title: 'Doubt-Solving Sessions',
    description:
      'Dedicated opportunities to clarify concepts before advancing to the next module.',
  },
  {
    key: 'tracking',
    title: 'Performance Tracking',
    description:
      'Consistent review of test progress so students understand their readiness over time.',
  },
] as const;

export const DEMO_FACULTY: FacultyDemoItem[] = [
  {
    id: 'fac-1',
    initials: 'FA',
    name: 'Sample Faculty Profile A',
    role: 'Quantitative Aptitude (Demo)',
    focusArea: 'SSC CGL · Banking · Railway',
    description:
      'Illustrative demo profile showing how lead mathematics and aptitude faculty are presented. No real identity or qualification is claimed.',
  },
  {
    id: 'fac-2',
    initials: 'FB',
    name: 'Sample Faculty Profile B',
    role: 'Reasoning & Practice (Demo)',
    focusArea: 'Structured Mock Review',
    description:
      'Illustrative demo profile representing faculty who conduct doubt-solving sessions and timed reasoning practice.',
  },
  {
    id: 'fac-3',
    initials: 'FC',
    name: 'Sample Faculty Profile C',
    role: 'Exam Guidance Mentor (Demo)',
    focusArea: 'Study Plans & Tracking',
    description:
      'Illustrative demo profile illustrating how personalised mentorship and exam planning roles appear on the live site.',
  },
];

export const DEMO_RESULTS: ResultDemoItem[] = [
  {
    id: 'res-1',
    initials: 'C1',
    label: 'Sample Entry 01',
    exam: 'SSC CGL (Demo)',
    cohort: 'Illustrative Cohort',
    highlight: 'Mock Test Benchmark',
    scoreLabel: '164 / 200',
  },
  {
    id: 'res-2',
    initials: 'C2',
    label: 'Sample Entry 02',
    exam: 'Banking (Demo)',
    cohort: 'Illustrative Cohort',
    highlight: 'Practice Score Sample',
    scoreLabel: '78 / 100',
  },
  {
    id: 'res-3',
    initials: 'C3',
    label: 'Sample Entry 03',
    exam: 'Railway (Demo)',
    cohort: 'Illustrative Cohort',
    highlight: 'Practice Score Sample',
    scoreLabel: '82 / 100',
  },
  {
    id: 'res-4',
    initials: 'C4',
    label: 'Sample Entry 04',
    exam: 'SSC CGL (Demo)',
    cohort: 'Illustrative Cohort',
    highlight: 'Mock Test Benchmark',
    scoreLabel: '158 / 200',
  },
];

export const DEMO_TESTIMONIALS: TestimonialDemoItem[] = [
  {
    id: 'test-1',
    initials: 'S1',
    author: 'Sample Student 1',
    track: 'SSC CGL · Morning Batch (Demo)',
    quote:
      '“The structured study plan and regular doubt-solving sessions kept my daily revision focused and easy to manage across the entire six-month schedule.”',
  },
  {
    id: 'test-2',
    initials: 'S2',
    author: 'Sample Student 2',
    track: 'Banking · Evening Batch (Demo)',
    quote:
      '“Attending the free 45-minute demo class made it easy to understand the teaching pace before choosing the evening batch at 5:00 PM.”',
  },
  {
    id: 'test-3',
    initials: 'S3',
    author: 'Sample Student 3',
    track: 'Railway · Morning Batch (Demo)',
    quote:
      '“Routine mock tests and performance tracking highlighted exactly which chapters needed more attention. This is a fictional sample testimonial for demonstration.”',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What courses do you offer?',
    answer:
      'Sharma SSC Academy offers three competitive examination preparation courses in this demonstration: SSC CGL (6 Months), Banking (5 Months), and Railway (4 Months).',
  },
  {
    question: 'What are the course fees?',
    answer:
      'The illustrative course fees are ₹8,000 for SSC CGL, ₹7,000 for Banking, and ₹6,000 for Railway. All course fees shown on this demo site are sample figures.',
  },
  {
    question: 'Are demo classes free?',
    answer:
      'Yes. You can book a free 45-minute demo session to experience the teaching approach before joining.',
  },
  {
    question: 'What are the batch timings?',
    answer:
      'Regular classes run in two batches: Morning at 8:00 AM and Evening at 5:00 PM. Available free demo class slots are 10:00 AM, 12:00 PM, and 4:00 PM.',
  },
  {
    question: 'How can I book a demo?',
    answer:
      'Scroll to the Student Enquiry Form on this page, enter your full name, WhatsApp mobile number, preferred course, demo date, and demo time slot, tick the consent checkbox, and click Submit Enquiry.',
  },
  {
    question: 'How can I contact the academy?',
    answer:
      'You can submit an enquiry through the form or use the floating WhatsApp contact button to open a pre-filled message. Note that the phone number, email address, and WhatsApp number in this demo are configurable placeholders.',
  },
];

export const CHAT_SUGGESTED_QUESTIONS = [
  'What courses are available?',
  'What are the fees?',
  'What are the batch timings?',
  'How can I book a free demo?',
] as const;

export function getWebhookUrl(): string {
  const value = import.meta.env.VITE_N8N_WEBHOOK_URL;
  return typeof value === 'string' ? value.trim() : '';
}

export function getWhatsAppNumber(): string {
  const value = import.meta.env.VITE_WHATSAPP_NUMBER;
  const digits = typeof value === 'string' ? value.replace(/\D/g, '') : '';
  return digits.length >= 10 ? digits : '910000000000';
}

export function isPlaceholderWhatsApp(number: string): boolean {
  return number === '910000000000' || /^910{10}$/.test(number);
}

export function getWhatsAppUrl(): string {
  const number = getWhatsAppNumber();
  const encodedText = encodeURIComponent(ACADEMY_INFO.whatsappMessage);
  return `https://wa.me/${number}?text=${encodedText}`;
}

export function normalizeIndianPhone(input: string): string | null {
  const stripped = input.replace(/[\s\-()]/g, '');
  const match = stripped.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
}

export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId.replace(/^#/, ''));
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
