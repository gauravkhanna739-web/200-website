import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');

interface StoredBooking {
  referenceNumber: string;
  status: 'Awaiting Company Confirmation';
  createdAt: string;
  fullName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  serviceCategory: string;
  specificService: string;
  workersRequired: number;
  siteType: string;
  bookingType: string;
  serviceFrequency: string;
  preferredDate: string;
  preferredTime: string;
  address: string;
  city: string;
  pinCode: string;
  additionalRequirements: string;
  attachmentName?: string;
  attachmentPreview?: string;
}

interface StoredEnquiry {
  enquiryId: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  city: string;
  message: string;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filename: string): T[] {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

function writeJsonFile<T>(filename: string, data: T[]) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function generateBookingRef(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString().slice(-3);
  return `CPC-${year}-${rand}${stamp}`;
}

function cleanText(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function notifyWebhook(eventType: string, payload: unknown) {
  const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType, timestamp: new Date().toISOString(), payload }),
    });
  } catch (err) {
    console.error('Notification webhook dispatch error:', err);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  // Customer-facing Booking & Quotation Submission
  app.post('/api/bookings', async (req, res) => {
    try {
      const body = req.body ?? {};
      const fullName = cleanText(body.fullName, 120);
      const mobileNumber = cleanText(body.mobileNumber, 20);
      const whatsappNumber = cleanText(body.whatsappNumber, 20) || mobileNumber;
      const email = cleanText(body.email, 160);
      const serviceCategory = cleanText(body.serviceCategory, 80);
      const specificService = cleanText(body.specificService, 140);
      const workersRequired = Math.max(1, Math.min(500, Number(body.workersRequired) || 1));
      const siteType = cleanText(body.siteType, 100);
      const bookingType = cleanText(body.bookingType, 80);
      const serviceFrequency = cleanText(body.serviceFrequency, 80);
      const preferredDate = cleanText(body.preferredDate, 40);
      const preferredTime = cleanText(body.preferredTime, 40);
      const address = cleanText(body.address, 400);
      const city = cleanText(body.city, 100);
      const pinCode = cleanText(body.pinCode, 16);
      const additionalRequirements = cleanText(body.additionalRequirements, 1500);
      const attachmentName = cleanText(body.attachmentName, 180) || undefined;
      const rawPreview = typeof body.attachmentPreview === 'string' ? body.attachmentPreview : '';
      const attachmentPreview =
        rawPreview.startsWith('data:image/') && rawPreview.length < 2_800_000 ? rawPreview : undefined;

      if (!fullName || fullName.length < 2) {
        return res.status(400).json({ error: 'Please enter your full name.' });
      }
      const digits = mobileNumber.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (!serviceCategory || !specificService) {
        return res.status(400).json({ error: 'Please select a service category and specific service.' });
      }
      if (!preferredDate || !address || !city || !pinCode) {
        return res.status(400).json({ error: 'Please complete the date and property address details.' });
      }

      const bookings = readJsonFile<StoredBooking>('bookings.json');
      const referenceNumber = generateBookingRef();
      const record: StoredBooking = {
        referenceNumber,
        status: 'Awaiting Company Confirmation',
        createdAt: new Date().toISOString(),
        fullName,
        mobileNumber,
        whatsappNumber,
        email,
        serviceCategory,
        specificService,
        workersRequired,
        siteType,
        bookingType,
        serviceFrequency,
        preferredDate,
        preferredTime,
        address,
        city,
        pinCode,
        additionalRequirements,
        attachmentName,
        attachmentPreview,
      };

      bookings.push(record);
      writeJsonFile('bookings.json', bookings);

      void notifyWebhook('booking.submitted', {
        ...record,
        attachmentPreview: record.attachmentPreview ? '[image-attached]' : undefined,
      });

      return res.status(201).json({
        referenceNumber,
        status: record.status,
        booking: {
          ...record,
          attachmentPreview: undefined,
        },
      });
    } catch (error) {
      console.error('Booking submission failed:', error);
      return res.status(500).json({ error: 'Unable to submit booking request right now.' });
    }
  });

  // Customer-only receipt lookup by exact Reference Number
  app.get('/api/bookings/:ref', (req, res) => {
    const ref = cleanText(req.params.ref, 40).toUpperCase();
    if (!ref) {
      return res.status(400).json({ error: 'Invalid reference number.' });
    }
    const bookings = readJsonFile<StoredBooking>('bookings.json');
    const found = bookings.find((b) => b.referenceNumber.toUpperCase() === ref);
    if (!found) {
      return res.status(404).json({ error: 'Booking request not found.' });
    }
    return res.json({
      ...found,
      attachmentPreview: undefined,
    });
  });

  // Customer Contact Enquiry
  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body ?? {};
      const fullName = cleanText(body.fullName, 120);
      const phone = cleanText(body.phone, 20);
      const email = cleanText(body.email, 160);
      const subject = cleanText(body.subject, 160);
      const city = cleanText(body.city, 100);
      const message = cleanText(body.message, 1500);

      if (!fullName || !phone || !message) {
        return res.status(400).json({ error: 'Name, phone number, and message are required.' });
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }

      const enquiries = readJsonFile<StoredEnquiry>('enquiries.json');
      const enquiryId = `ENQ-${Date.now().toString().slice(-6)}`;
      const record: StoredEnquiry = {
        enquiryId,
        createdAt: new Date().toISOString(),
        fullName,
        phone,
        email,
        subject: subject || 'General Service Enquiry',
        city: city || 'Coimbatore',
        message,
      };
      enquiries.push(record);
      writeJsonFile('enquiries.json', enquiries);

      void notifyWebhook('contact.submitted', record);

      return res.status(201).json({ enquiryId, status: 'Received' });
    } catch (error) {
      console.error('Contact submission failed:', error);
      return res.status(500).json({ error: 'Unable to send enquiry right now.' });
    }
  });

  // Optional Newsletter Subscription
  app.post('/api/newsletter', (req, res) => {
    const email = cleanText(req.body?.email, 160).toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    const list = readJsonFile<{ email: string; subscribedAt: string }>('subscribers.json');
    if (!list.some((item) => item.email === email)) {
      list.push({ email, subscribedAt: new Date().toISOString() });
      writeJsonFile('subscribers.json', list);
    }
    return res.status(201).json({ subscribed: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`24/7 Cleaning & Property Care server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
