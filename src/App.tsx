import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ChatAssistantWidget } from './components/ChatAssistantWidget';
import { CoursesSection } from './components/CoursesSection';
import { DemoBannerSection } from './components/DemoBannerSection';
import { EnquiryFormSection } from './components/EnquiryFormSection';
import { FacultySection } from './components/FacultySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ResultsSection } from './components/ResultsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustStrip } from './components/TrustStrip';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhyChooseSection } from './components/WhyChooseSection';
import {
  scrollToSection,
  type CourseOption,
  type DemoTimeSlot,
} from './config/academy';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<CourseOption>('SSC CGL');
  const [selectedTime, setSelectedTime] = useState<DemoTimeSlot>('10:00 AM');

  const handleBookDemo = (slot?: DemoTimeSlot) => {
    if (slot) {
      setSelectedTime(slot);
    }
    scrollToSection('#enquiry');
  };

  const handleEnquireCourse = (course: CourseOption) => {
    setSelectedCourse(course);
    scrollToSection('#enquiry');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#202938]">
      <Navbar onBookDemo={() => handleBookDemo()} />

      <main>
        <HeroSection onBookDemo={() => handleBookDemo()} />
        <TrustStrip />
        <AboutSection />
        <CoursesSection onEnquireCourse={handleEnquireCourse} />
        <WhyChooseSection />
        <FacultySection />
        <ResultsSection />
        <TestimonialsSection />
        <DemoBannerSection onSelectSlot={handleBookDemo} />
        <EnquiryFormSection
          selectedCourse={selectedCourse}
          selectedTime={selectedTime}
          onCourseChange={setSelectedCourse}
          onTimeChange={setSelectedTime}
        />
        <FaqSection />
      </main>

      <Footer onSelectCourse={handleEnquireCourse} />
      <ChatAssistantWidget onBookDemo={() => handleBookDemo()} />
      <WhatsAppFloat />
    </div>
  );
}
