import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const STUDIO_EMAIL = 'prodigital.pixel.agency@gmail.com';
const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');
const BOOKINGS_FILE = path.resolve(DATA_DIR, 'bookings.json');

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  company: z.string().trim().max(160).optional().default(''),
  service: z.string().trim().min(2, 'Please select a service.').max(120),
  budget: z.string().trim().min(2, 'Please select an estimated budget range.').max(80),
  timeline: z.string().trim().min(2, 'Please select a target timeline.').max(80),
  description: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters describing your goals, scope, or links.')
    .max(4000),
  website: z.string().optional().default(''),
});

const bookingSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  date: z.string().trim().min(8, 'Please choose a preferred date.').max(30),
  timeSlot: z.string().trim().min(3, 'Please select a 30-minute slot.').max(40),
  timezone: z.string().trim().min(2, 'Please select your time zone.').max(60),
  topic: z.string().trim().min(2, 'Please select a call topic.').max(140),
  notes: z.string().trim().max(2000).optional().default(''),
  website: z.string().optional().default(''),
});

interface StoredEnquiry {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  targetEmail: string;
  deliveryMode: 'email_dispatched' | 'studio_inbox';
}

interface StoredBooking {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  date: string;
  timeSlot: string;
  timezone: string;
  topic: string;
  notes: string;
  targetEmail: string;
  deliveryMode: 'email_dispatched' | 'studio_inbox';
}

async function persistRecord<T>(targetFile: string, record: T): Promise<void> {
  const safePath = path.resolve(targetFile);
  if (!safePath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: T[] = [];
  try {
    const raw = await fs.readFile(safePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.unshift(record);
  await fs.writeFile(safePath, JSON.stringify(existing.slice(0, 200), null, 2), 'utf8');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));
  const httpServer = http.createServer(app);

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      agency: 'PIXEL AGENCY',
      emailRelayConfigured: Boolean(process.env.RESEND_API_KEY),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: 'Validation failed. Please check the highlighted fields.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const payload = parsed.data;
    if (payload.website && payload.website.trim().length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Submission rejected.',
      });
    }

    const referenceId = `PX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || STUDIO_EMAIL;

    if (resendKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Pixel Agency Enquiries <onboarding@resend.dev>',
            to: [toEmail],
            reply_to: payload.email,
            subject: `[${referenceId}] New Project Brief — ${payload.service} (${payload.name})`,
            text: [
              `Reference: ${referenceId}`,
              `Name: ${payload.name}`,
              `Email: ${payload.email}`,
              `Company: ${payload.company || 'Not specified'}`,
              `Service: ${payload.service}`,
              `Budget: ${payload.budget}`,
              `Timeline: ${payload.timeline}`,
              '',
              'Project Brief:',
              payload.description,
            ].join('\n'),
          }),
        });

        if (!resendRes.ok) {
          const detail = await resendRes.text();
          console.error('Resend API error:', resendRes.status, detail);
          return res.status(502).json({
            ok: false,
            error: `Email delivery service returned an error. Please email ${STUDIO_EMAIL} directly.`,
          });
        }

        await persistRecord<StoredEnquiry>(ENQUIRIES_FILE, {
          id: referenceId,
          receivedAt: new Date().toISOString(),
          name: payload.name,
          email: payload.email,
          company: payload.company,
          service: payload.service,
          budget: payload.budget,
          timeline: payload.timeline,
          description: payload.description,
          targetEmail: toEmail,
          deliveryMode: 'email_dispatched',
        });

        return res.status(200).json({
          ok: true,
          mode: 'email_dispatched',
          referenceId,
          targetEmail: toEmail,
          message: `Brief ${referenceId} sent directly to ${toEmail}. We reply within 24 hours across all time zones.`,
        });
      } catch (err) {
        console.error('Contact dispatch failed:', err);
        return res.status(502).json({
          ok: false,
          error: `Could not reach the email delivery relay. Please try again or email ${STUDIO_EMAIL} directly.`,
        });
      }
    }

    try {
      await persistRecord<StoredEnquiry>(ENQUIRIES_FILE, {
        id: referenceId,
        receivedAt: new Date().toISOString(),
        name: payload.name,
        email: payload.email,
        company: payload.company,
        service: payload.service,
        budget: payload.budget,
        timeline: payload.timeline,
        description: payload.description,
        targetEmail: toEmail,
        deliveryMode: 'studio_inbox',
      });

      return res.status(201).json({
        ok: true,
        mode: 'studio_inbox',
        referenceId,
        targetEmail: toEmail,
        message: `Brief ${referenceId} saved for ${toEmail}. You can also click "Send via Gmail" below to confirm directly in Gmail.`,
      });
    } catch (err) {
      console.error('Failed to persist enquiry:', err);
      return res.status(500).json({
        ok: false,
        error: `Unable to record your enquiry right now. Please contact ${STUDIO_EMAIL} directly.`,
      });
    }
  });

  app.post('/api/booking', async (req, res) => {
    const parsed = bookingSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: 'Please complete all required booking details.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const payload = parsed.data;
    if (payload.website && payload.website.trim().length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Booking request rejected.',
      });
    }

    const referenceId = `BK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || STUDIO_EMAIL;

    if (resendKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Pixel Agency Bookings <onboarding@resend.dev>',
            to: [toEmail],
            reply_to: payload.email,
            subject: `[${referenceId}] 30-Min Discovery Call Request — ${payload.date} (${payload.timeSlot})`,
            text: [
              `Booking Reference: ${referenceId}`,
              `Name: ${payload.name}`,
              `Client Email: ${payload.email}`,
              `Requested Date: ${payload.date}`,
              `Preferred 30-Min Slot: ${payload.timeSlot}`,
              `Time Zone: ${payload.timezone}`,
              `Topic / Service: ${payload.topic}`,
              '',
              'Call Notes:',
              payload.notes || 'None provided',
            ].join('\n'),
          }),
        });

        if (!resendRes.ok) {
          const detail = await resendRes.text();
          console.error('Resend booking API error:', resendRes.status, detail);
          return res.status(502).json({
            ok: false,
            error: `Booking relay returned an error. Please email ${STUDIO_EMAIL} directly.`,
          });
        }

        await persistRecord<StoredBooking>(BOOKINGS_FILE, {
          id: referenceId,
          receivedAt: new Date().toISOString(),
          name: payload.name,
          email: payload.email,
          date: payload.date,
          timeSlot: payload.timeSlot,
          timezone: payload.timezone,
          topic: payload.topic,
          notes: payload.notes,
          targetEmail: toEmail,
          deliveryMode: 'email_dispatched',
        });

        return res.status(200).json({
          ok: true,
          mode: 'email_dispatched',
          referenceId,
          targetEmail: toEmail,
          message: `30-min call request ${referenceId} sent directly to ${toEmail}.`,
        });
      } catch (err) {
        console.error('Booking dispatch failed:', err);
        return res.status(502).json({
          ok: false,
          error: `Could not reach email relay. Please send your booking via Gmail to ${STUDIO_EMAIL}.`,
        });
      }
    }

    try {
      await persistRecord<StoredBooking>(BOOKINGS_FILE, {
        id: referenceId,
        receivedAt: new Date().toISOString(),
        name: payload.name,
        email: payload.email,
        date: payload.date,
        timeSlot: payload.timeSlot,
        timezone: payload.timezone,
        topic: payload.topic,
        notes: payload.notes,
        targetEmail: toEmail,
        deliveryMode: 'studio_inbox',
      });

      return res.status(201).json({
        ok: true,
        mode: 'studio_inbox',
        referenceId,
        targetEmail: toEmail,
        message: `Call slot ${referenceId} reserved for ${toEmail}. Click "Send Booking via Gmail" below to open a pre-filled confirmation email to ${toEmail}.`,
      });
    } catch (err) {
      console.error('Failed to persist booking:', err);
      return res.status(500).json({
        ok: false,
        error: `Unable to save booking right now. Please email ${STUDIO_EMAIL} directly.`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`PIXEL AGENCY server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
