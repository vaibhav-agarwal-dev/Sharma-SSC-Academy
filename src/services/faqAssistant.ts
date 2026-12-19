export interface AssistantReply {
  text: string;
  source: 'demo-faq';
  suggestDemoBooking?: boolean;
}

/**
 * Demo FAQ Assistant service.
 *
 * This initial implementation answers strictly from the supplied demonstration
 * academy information without exposing any API keys in frontend code.
 *
 * Future Gemini API integration path:
 * Replace the body of `askAcademyAssistant` with a POST fetch to a secure
 * backend route (e.g. `/api/chat`) or an n8n webhook URL configured via an
 * environment variable (such as `VITE_CHAT_WEBHOOK_URL`).
 */
export async function askAcademyAssistant(question: string): Promise<AssistantReply> {
  const q = question.trim().toLowerCase();

  // Brief delay so the UI feels responsive without pretending to call an LLM.
  await new Promise((resolve) => window.setTimeout(resolve, 220));

  if (/(fee|cost|price|charge|₹|rupee|tuition)/.test(q)) {
    return {
      text: 'The illustrative course fees on this demo site are:\n• SSC CGL: ₹8,000 (6 Months)\n• Banking: ₹7,000 (5 Months)\n• Railway: ₹6,000 (4 Months)\nAll figures are fictional sample data for demonstration.',
      source: 'demo-faq',
      suggestDemoBooking: true,
    };
  }

  if (/(batch|timing|time|morning|evening|slot|schedule)/.test(q)) {
    return {
      text: 'Regular course batches run at two timings: Morning at 8:00 AM and Evening at 5:00 PM.\nFree 45-minute demo slots are available at 10:00 AM, 12:00 PM, and 4:00 PM.',
      source: 'demo-faq',
      suggestDemoBooking: true,
    };
  }

  if (/(demo|trial|free|book|slot|enquiry|enroll|join)/.test(q)) {
    return {
      text: 'Yes, demo classes are free (45-minute session). You can book a slot using the Student Enquiry Form on this page—choose your course, preferred date, and time slot (10:00 AM, 12:00 PM, or 4:00 PM).',
      source: 'demo-faq',
      suggestDemoBooking: true,
    };
  }

  if (/(course|ssc|bank|railway|program|offer|available|subject)/.test(q)) {
    return {
      text: 'Sharma SSC Academy offers three demo preparation courses:\n• SSC CGL — 6 Months (₹8,000)\n• Banking — 5 Months (₹7,000)\n• Railway — 4 Months (₹6,000)\nEach runs in Morning (8:00 AM) and Evening (5:00 PM) batches.',
      source: 'demo-faq',
    };
  }

  if (/(contact|phone|email|whatsapp|address|jaipur|where|location)/.test(q)) {
    return {
      text: 'Sharma SSC Academy is based in Jaipur, Rajasthan (fictional demo institute). Use the Student Enquiry Form or the WhatsApp contact button at the bottom-right. Phone, email, and WhatsApp details shown here are demo placeholders.',
      source: 'demo-faq',
    };
  }

  if (/(faculty|teacher|mentor|result|testimonial)/.test(q)) {
    return {
      text: 'All faculty profiles, exam results, and student testimonials on this website are clearly labelled illustrative demo content—not real people, verified reviews, or actual results.',
      source: 'demo-faq',
    };
  }

  return {
    text: 'I am a demo FAQ assistant limited to the academy details shown on this website. Try asking about available courses, course fees, batch timings, how to book a free demo class, or contact details.',
    source: 'demo-faq',
    suggestDemoBooking: true,
  };
}
