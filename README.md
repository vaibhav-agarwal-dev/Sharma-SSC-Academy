# Sharma SSC Academy (Portfolio Demonstration Website)

A modern, responsive coaching institute website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** for a fictional demonstration institute (**Sharma SSC Academy**, Jaipur, Rajasthan, India).

All courses, fees, batch timings, faculty profiles, exam results, testimonials, phone numbers, and email addresses on this site are **fictional demonstration data**—never real candidates, verified reviews, or actual outcomes.

## What's Included

- **Sticky Responsive Navigation** with mobile drawer (`Home`, `About`, `Courses`, `Results`, `Faculty`, `Contact`, `Book Free Demo`)
- **Split-Layout Hero** (`Prepare Today. Succeed Tomorrow.`) with classroom photography and concise preparation highlights
- **Trust Strip** (`SSC CGL Preparation`, `Banking Preparation`, `Railway Preparation`, `Regular Mock Tests`)
- **About**, **Courses** (`SSC CGL`, `Banking`, `Railway`), **Why Choose Us**, **Faculty (Demo Profiles)**, **Results (Illustrative Demo Data)**, **Testimonials (Fictional Samples)**, **Free Demo Banner**, **FAQ Accordion**, and **Footer**
- **Validated Student Enquiry Form** (`Full Name`, `WhatsApp Mobile Number`, `Select Course`, `Preferred Demo Date`, `Preferred Demo Time`, required consent) prepared for n8n webhook integration
- **Floating Demo FAQ Assistant** (bottom-left) answering supplied FAQ questions, with an isolated service layer (`src/services/faqAssistant.ts`) ready for future Gemini API integration via a secure backend or n8n webhook
- **Floating WhatsApp Contact Button** (bottom-right) using a configurable placeholder phone number and pre-filled message (`Hello Sharma SSC Academy, I would like to know more about your courses.`)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment example:
   ```bash
   cp .env.example .env
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

| Variable | Description |
| :--- | :--- |
| `N8N_WEBHOOK_URL` | Private server-side HTTPS POST endpoint for your n8n Webhook node, read only by `api/enquiry.ts`. Never prefix with `VITE_`. If left blank, `POST /api/enquiry` returns HTTP `503` (`WEBHOOK_NOT_CONFIGURED`) and the form displays a safe configuration notice with the validated JSON payload instead of claiming delivery. |
| `VITE_WHATSAPP_NUMBER` | Configurable WhatsApp number in digits with country code (no `+` or spaces). Defaults to demo placeholder `910000000000`. |

> **Security:** Never put API keys (including Gemini API keys) in `VITE_*` client-side environment variables. Route future AI assistant calls through a secure backend endpoint or n8n webhook.

## n8n Webhook Payload Format

```json
{
  "name": "Student Name",
  "phone": "9876543210",
  "course": "SSC CGL",
  "demo_date": "2026-12-25",
  "demo_time": "10:00 AM",
  "submitted_at": "2026-12-19T14:30:00.000Z",
  "consent": true
}
```

## Vercel Deployment

Import this project in Vercel (`Build Command: npm run build`, `Output Directory: dist`). Vercel automatically deploys `api/enquiry.ts` as a serverless function at `/api/enquiry` alongside the static `dist` bundle. Set `N8N_WEBHOOK_URL` (private server-side variable) and `VITE_WHATSAPP_NUMBER` in **Project Settings → Environment Variables**, and deploy.

For local testing of both the frontend and `/api/enquiry`, run `vercel dev` instead of `npm run dev` (plain Vite dev does not execute Vercel serverless functions in `api/`).
