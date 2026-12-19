import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import {
  ACADEMY_INFO,
  getWebhookUrl,
  normalizeIndianPhone,
  type CourseOption,
  type DemoTimeSlot,
} from '../config/academy';

interface EnquiryFormSectionProps {
  selectedCourse: CourseOption;
  selectedTime: DemoTimeSlot;
  onCourseChange: (course: CourseOption) => void;
  onTimeChange: (time: DemoTimeSlot) => void;
}

interface EnquiryPayload {
  name: string;
  phone: string;
  course: CourseOption;
  demo_date: string;
  demo_time: DemoTimeSlot;
  submitted_at: string;
  consent: boolean;
}

type FieldErrors = Partial<
  Record<'name' | 'phone' | 'course' | 'demoDate' | 'demoTime' | 'consent', string>
>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; payload: EnquiryPayload }
  | { status: 'unconfigured'; payload: EnquiryPayload }
  | { status: 'error'; message: string };

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function EnquiryFormSection({
  selectedCourse,
  selectedTime,
  onCourseChange,
  onTimeChange,
}: EnquiryFormSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [demoDate, setDemoDate] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const lastSubmittedRef = useRef<{ signature: string; at: number } | null>(null);
  const inFlightRef = useRef(false);

  const webhookUrl = getWebhookUrl();
  const isWebhookConfigured = webhookUrl.length > 0;
  const minDate = getTodayIsoDate();

  useEffect(() => {
    if (submission.status === 'error' || submission.status === 'unconfigured') {
      setSubmission({ status: 'idle' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, phone, selectedCourse, demoDate, selectedTime, consent]);

  const validate = (): { errors: FieldErrors; normalizedPhone: string | null } => {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Full name must be at least 2 characters.';
    }

    const normalizedPhone = normalizeIndianPhone(phone);
    if (!phone.trim()) {
      nextErrors.phone = 'Please enter your WhatsApp mobile number.';
    } else if (!normalizedPhone) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (optional +91).';
    }

    if (!selectedCourse) {
      nextErrors.course = 'Please select a course.';
    }

    if (!demoDate) {
      nextErrors.demoDate = 'Please select a preferred demo date.';
    } else if (demoDate < minDate) {
      nextErrors.demoDate = 'Please choose today or an upcoming date.';
    }

    if (!selectedTime) {
      nextErrors.demoTime = 'Please select a preferred demo time.';
    }

    if (!consent) {
      nextErrors.consent = 'Please agree to be contacted regarding your enquiry.';
    }

    return { errors: nextErrors, normalizedPhone };
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (inFlightRef.current || submission.status === 'submitting') {
      return;
    }

    const { errors: validationErrors, normalizedPhone } = validate();
    if (Object.keys(validationErrors).length > 0 || !normalizedPhone) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const payload: EnquiryPayload = {
      name: name.trim(),
      phone: normalizedPhone,
      course: selectedCourse,
      demo_date: demoDate,
      demo_time: selectedTime,
      submitted_at: new Date().toISOString(),
      consent: true,
    };

    const signature = [
      payload.name.toLowerCase(),
      payload.phone,
      payload.course,
      payload.demo_date,
      payload.demo_time,
    ].join('|');

    if (
      isWebhookConfigured &&
      lastSubmittedRef.current &&
      lastSubmittedRef.current.signature === signature &&
      Date.now() - lastSubmittedRef.current.at < 30000
    ) {
      setSubmission({
        status: 'error',
        message:
          'This exact enquiry was already submitted moments ago. Update a detail or wait before trying again.',
      });
      return;
    }

    if (!isWebhookConfigured) {
      setSubmission({ status: 'unconfigured', payload });
      return;
    }

    inFlightRef.current = true;
    setSubmission({ status: 'submitting' });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`The enquiry endpoint responded with status ${response.status}.`);
      }

      lastSubmittedRef.current = { signature, at: Date.now() };
      setSubmission({ status: 'success', payload });
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      const detail = isAbort
        ? 'The request timed out while waiting for the webhook server.'
        : err instanceof Error
          ? err.message
          : 'A network error occurred.';

      setSubmission({
        status: 'error',
        message: `We could not submit your enquiry right now (${detail}). Your details are preserved below—please check your connection and try again.`,
      });
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRef.current = false;
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setDemoDate('');
    setConsent(false);
    setErrors({});
    setSubmission({ status: 'idle' });
  };

  return (
    <section
      id="enquiry"
      className="border-t border-[#E5E8ED] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
              STUDENT ENQUIRY FORM
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.1vw,2.45rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
              Request Your Free Demo Session
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#687386]">
              Share your preferred course, date, and demo time slot. This form is
              ready to POST clean JSON payloads to an n8n webhook configured via{' '}
              <code className="rounded bg-[#FAFAF7] border border-[#E5E8ED] px-1.5 py-0.5 text-xs font-medium text-[#142B4B]">
                VITE_N8N_WEBHOOK_URL
              </code>
              .
            </p>

            <div className="mt-8 space-y-3.5 border-t border-[#E5E8ED] pt-6 text-sm text-[#687386]">
              <div className="flex items-start justify-between gap-4">
                <span className="font-medium text-[#142B4B]">Session Length</span>
                <span className="text-right">45 minutes · Free</span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-medium text-[#142B4B]">Demo Slots</span>
                <span className="text-right tabular-nums">10:00 AM, 12:00 PM &amp; 4:00 PM</span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-medium text-[#142B4B]">Regular Batches</span>
                <span className="text-right tabular-nums">8:00 AM &amp; 5:00 PM</span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-medium text-[#142B4B]">Courses</span>
                <span className="text-right">SSC CGL, Banking &amp; Railway</span>
              </div>
            </div>

            {!isWebhookConfigured && (
              <div className="mt-7 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/75 p-4 text-xs leading-relaxed text-amber-950">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Demo Mode: Webhook Not Configured</p>
                  <p className="mt-1 text-amber-900">
                    Set <code className="font-semibold">VITE_N8N_WEBHOOK_URL</code> in
                    your environment variables to send live requests to n8n. Without
                    it, submitting validates inputs and previews the JSON payload
                    without claiming delivery.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E5E8ED] bg-[#FAFAF7] p-6 sm:p-8">
              {submission.status === 'success' ? (
                <div role="status" className="py-4">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-[#142B4B]">
                        Enquiry Submitted Successfully
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#687386]">
                        Your enquiry for <strong>{submission.payload.course}</strong> has
                        been delivered to the configured n8n webhook for{' '}
                        <strong className="tabular-nums">{submission.payload.demo_date}</strong>{' '}
                        at <strong className="tabular-nums">{submission.payload.demo_time}</strong>.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3 rounded-lg border border-[#E5E8ED] bg-white p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#687386]">Full Name</dt>
                      <dd className="mt-0.5 font-semibold text-[#142B4B]">
                        {submission.payload.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#687386]">WhatsApp Mobile Number</dt>
                      <dd className="mt-0.5 font-semibold text-[#142B4B] tabular-nums">
                        {submission.payload.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#687386]">Course</dt>
                      <dd className="mt-0.5 font-semibold text-[#142B4B]">
                        {submission.payload.course}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#687386]">Preferred Demo</dt>
                      <dd className="mt-0.5 font-semibold text-[#142B4B] tabular-nums">
                        {submission.payload.demo_date} · {submission.payload.demo_time}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#142B4B]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#142B4B] transition-colors hover:bg-[#142B4B]/5 cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-sm font-semibold text-[#142B4B]"
                      >
                        Full Name <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Rahul Sharma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        className={`min-h-[46px] w-full rounded-md border bg-white px-3.5 py-2.5 text-[15px] text-[#202938] placeholder:text-[#687386]/70 transition-colors focus:border-[#142B4B] focus:outline-none focus:ring-2 focus:ring-[#142B4B]/15 ${
                          errors.name ? 'border-red-500' : 'border-[#E5E8ED]'
                        }`}
                      />
                      {errors.name && (
                        <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-1.5 block text-sm font-semibold text-[#142B4B]"
                      >
                        WhatsApp Mobile Number <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 9876543210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : 'enquiry-phone-hint'}
                        className={`min-h-[46px] w-full rounded-md border bg-white px-3.5 py-2.5 text-[15px] text-[#202938] placeholder:text-[#687386]/70 tabular-nums transition-colors focus:border-[#142B4B] focus:outline-none focus:ring-2 focus:ring-[#142B4B]/15 ${
                          errors.phone ? 'border-red-500' : 'border-[#E5E8ED]'
                        }`}
                      />
                      {errors.phone ? (
                        <p id="enquiry-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      ) : (
                        <p id="enquiry-phone-hint" className="mt-1.5 text-xs text-[#687386]">
                          10-digit Indian mobile number (optional +91).
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-course"
                      className="mb-1.5 block text-sm font-semibold text-[#142B4B]"
                    >
                      Select Course <span className="text-[#B45309]">*</span>
                    </label>
                    <select
                      id="enquiry-course"
                      name="course"
                      value={selectedCourse}
                      onChange={(e) => onCourseChange(e.target.value as CourseOption)}
                      className="min-h-[46px] w-full rounded-md border border-[#E5E8ED] bg-white px-3.5 py-2.5 text-[15px] text-[#202938] transition-colors focus:border-[#142B4B] focus:outline-none focus:ring-2 focus:ring-[#142B4B]/15"
                    >
                      <option value="SSC CGL">SSC CGL</option>
                      <option value="Banking">Banking</option>
                      <option value="Railway">Railway</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="mb-1.5 block text-sm font-semibold text-[#142B4B]"
                      >
                        Preferred Demo Date <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="enquiry-date"
                        name="demo_date"
                        type="date"
                        min={minDate}
                        value={demoDate}
                        onChange={(e) => {
                          setDemoDate(e.target.value);
                          if (errors.demoDate) setErrors((prev) => ({ ...prev, demoDate: undefined }));
                        }}
                        aria-invalid={Boolean(errors.demoDate)}
                        aria-describedby={errors.demoDate ? 'enquiry-date-error' : undefined}
                        className={`min-h-[46px] w-full rounded-md border bg-white px-3.5 py-2.5 text-[15px] text-[#202938] tabular-nums transition-colors focus:border-[#142B4B] focus:outline-none focus:ring-2 focus:ring-[#142B4B]/15 ${
                          errors.demoDate ? 'border-red-500' : 'border-[#E5E8ED]'
                        }`}
                      />
                      {errors.demoDate && (
                        <p id="enquiry-date-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.demoDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-time"
                        className="mb-1.5 block text-sm font-semibold text-[#142B4B]"
                      >
                        Preferred Demo Time <span className="text-[#B45309]">*</span>
                      </label>
                      <select
                        id="enquiry-time"
                        name="demo_time"
                        value={selectedTime}
                        onChange={(e) => onTimeChange(e.target.value as DemoTimeSlot)}
                        className="min-h-[46px] w-full rounded-md border border-[#E5E8ED] bg-white px-3.5 py-2.5 text-[15px] text-[#202938] tabular-nums transition-colors focus:border-[#142B4B] focus:outline-none focus:ring-2 focus:ring-[#142B4B]/15"
                      >
                        {ACADEMY_INFO.demoSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="flex items-start gap-3 text-sm leading-relaxed text-[#202938] cursor-pointer">
                      <input
                        id="enquiry-consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                        }}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'enquiry-consent-error' : undefined}
                        className="mt-1 h-4 w-4 shrink-0 rounded border-[#E5E8ED] accent-[#142B4B]"
                      />
                      <span>
                        I agree to be contacted by Sharma SSC Academy regarding my
                        enquiry and demo booking. <span className="text-[#B45309]">*</span>
                      </span>
                    </label>
                    {errors.consent && (
                      <p id="enquiry-consent-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  {submission.status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                      <span>{submission.message}</span>
                    </div>
                  )}

                  {submission.status === 'unconfigured' && (
                    <div
                      role="status"
                      className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
                    >
                      <div className="flex items-start gap-2.5">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold">
                            Enquiry Not Sent — Webhook Configuration Required
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-amber-900">
                            All fields passed validation, but{' '}
                            <code className="font-semibold">VITE_N8N_WEBHOOK_URL</code> is
                            not configured in this environment. Configure it in{' '}
                            <code className="font-semibold">.env</code> or Vercel settings
                            to enable real POST submissions. Your form entries are kept
                            intact above.
                          </p>
                          <p className="mt-3 text-xs font-semibold text-amber-950">
                            JSON payload ready for n8n:
                          </p>
                          <pre className="mt-1.5 overflow-x-auto rounded-md bg-[#142B4B] p-3 text-xs leading-relaxed text-slate-100">
                            {JSON.stringify(submission.payload, null, 2)}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submission.status === 'submitting'}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-[15px] font-bold text-[#142B4B] transition-colors duration-200 hover:bg-[#D97714] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B4B] cursor-pointer"
                  >
                    {submission.status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
