import type { IncomingMessage, ServerResponse } from 'node:http';

type CourseOption = 'SSC CGL' | 'Banking' | 'Railway';
type DemoTimeSlot = '10:00 AM' | '12:00 PM' | '4:00 PM';

interface EnquiryPayload {
  name: string;
  phone: string;
  course: CourseOption;
  demo_date: string;
  demo_time: DemoTimeSlot;
  submitted_at: string;
  consent: true;
}

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelLikeResponse extends ServerResponse {
  status: (statusCode: number) => VercelLikeResponse;
  json: (body: Record<string, unknown>) => VercelLikeResponse;
}

const ALLOWED_COURSES = new Set<string>(['SSC CGL', 'Banking', 'Railway']);
const ALLOWED_TIME_SLOTS = new Set<string>(['10:00 AM', '12:00 PM', '4:00 PM']);
const INDIAN_PHONE_REGEX = /^(?:\+91|91|0)?([6-9]\d{9})$/;
const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;
const UPSTREAM_TIMEOUT_MS = 12000;

function normalizeIndianPhone(input: string): string | null {
  const stripped = input.replace(/[\s\-()]/g, '');
  const match = stripped.match(INDIAN_PHONE_REGEX);
  return match ? match[1] : null;
}

function isValidCalendarDate(dateStr: string): boolean {
  const match = dateStr.match(ISO_DATE_REGEX);
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function getYesterdayUtcIsoDate(): string {
  const now = new Date();
  now.setUTCDate(now.getUTCDate() - 1);
  return now.toISOString().slice(0, 10);
}

function isValidWebhookUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function parseRequestBody(body: unknown): Record<string, unknown> | null {
  if (typeof body === 'string') {
    try {
      const parsed: unknown = JSON.parse(body);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  }

  if (body && typeof body === 'object' && !Array.isArray(body)) {
    return body as Record<string, unknown>;
  }

  return null;
}

function validateEnquiryPayload(
  raw: Record<string, unknown>,
): { payload?: EnquiryPayload; errors?: Record<string, string> } {
  const errors: Record<string, string> = {};

  const trimmedName = typeof raw.name === 'string' ? raw.name.trim() : '';
  if (!trimmedName) {
    errors.name = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  } else if (trimmedName.length > 120) {
    errors.name = 'Full name must be 120 characters or fewer.';
  }

  const rawPhone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const normalizedPhone = rawPhone ? normalizeIndianPhone(rawPhone) : null;
  if (!rawPhone) {
    errors.phone = 'WhatsApp mobile number is required.';
  } else if (!normalizedPhone) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (optional +91).';
  }

  const course = typeof raw.course === 'string' ? raw.course.trim() : '';
  if (!ALLOWED_COURSES.has(course)) {
    errors.course = 'Please select a valid course (SSC CGL, Banking, or Railway).';
  }

  const demoDate = typeof raw.demo_date === 'string' ? raw.demo_date.trim() : '';
  if (!demoDate) {
    errors.demo_date = 'Preferred demo date is required.';
  } else if (!isValidCalendarDate(demoDate)) {
    errors.demo_date = 'Preferred demo date must be a valid YYYY-MM-DD date.';
  } else if (demoDate < getYesterdayUtcIsoDate()) {
    errors.demo_date = 'Please choose today or an upcoming date.';
  }

  const demoTime = typeof raw.demo_time === 'string' ? raw.demo_time.trim() : '';
  if (!ALLOWED_TIME_SLOTS.has(demoTime)) {
    errors.demo_time = 'Please select a valid demo time slot (10:00 AM, 12:00 PM, or 4:00 PM).';
  }

  if (raw.consent !== true) {
    errors.consent = 'Consent is required before submitting an enquiry.';
  }

  let submittedAt = new Date().toISOString();
  if (raw.submitted_at !== undefined) {
    if (
      typeof raw.submitted_at !== 'string' ||
      Number.isNaN(Date.parse(raw.submitted_at))
    ) {
      errors.submitted_at = 'submitted_at must be a valid ISO date string.';
    } else {
      submittedAt = new Date(raw.submitted_at).toISOString();
    }
  }

  if (Object.keys(errors).length > 0 || !normalizedPhone) {
    return { errors };
  }

  return {
    payload: {
      name: trimmedName,
      phone: normalizedPhone,
      course: course as CourseOption,
      demo_date: demoDate,
      demo_time: demoTime as DemoTimeSlot,
      submitted_at: submittedAt,
      consent: true,
    },
  };
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse,
): Promise<VercelLikeResponse> {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      ok: false,
      error: 'Method not allowed. Use POST.',
    });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim() ?? '';
  if (!webhookUrl) {
    return res.status(503).json({
      ok: false,
      code: 'WEBHOOK_NOT_CONFIGURED',
      error: 'The enquiry webhook is not configured on the server.',
    });
  }

  if (!isValidWebhookUrl(webhookUrl)) {
    console.error('Invalid N8N_WEBHOOK_URL format configured on server.');
    return res.status(500).json({
      ok: false,
      error: 'The enquiry webhook configuration is invalid.',
    });
  }

  const parsedBody = parseRequestBody(req.body);
  if (!parsedBody) {
    return res.status(400).json({
      ok: false,
      error: 'Request body must be a valid JSON object.',
    });
  }

  const { payload, errors } = validateEnquiryPayload(parsedBody);
  if (errors || !payload) {
    return res.status(400).json({
      ok: false,
      error: 'Please check the submitted enquiry details and try again.',
      details: errors,
    });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstreamResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!upstreamResponse.ok) {
      console.error(
        `n8n webhook request failed with HTTP status ${upstreamResponse.status}.`,
      );
      return res.status(502).json({
        ok: false,
        error: 'Unable to deliver your enquiry right now. Please try again shortly.',
      });
    }

    return res.status(200).json({
      ok: true,
      message: 'Enquiry submitted successfully.',
    });
  } catch (error) {
    const isAbort = error instanceof Error && error.name === 'AbortError';
    if (isAbort) {
      console.error('n8n webhook request timed out.');
      return res.status(504).json({
        ok: false,
        error: 'The enquiry service timed out. Please try again.',
      });
    }

    console.error('n8n webhook request encountered a network error.');
    return res.status(502).json({
      ok: false,
      error: 'Unable to reach the enquiry service right now. Please try again shortly.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
