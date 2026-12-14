import type { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(4000),
  website: z.string().optional(), // honeypot
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: parsed.error.issues[0]?.message || 'Invalid form submission.',
    });
  }

  const { name, email, message, website } = parsed.data;

  // Silent honeypot drop for bots
  if (website && website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'jnimneh20@gmail.com';

  if (resendApiKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [recipientEmail],
          reply_to: email,
          subject: `New Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error('Resend API error:', errText);
        return res.status(502).json({
          message: 'Could not send email right now. Please email jnimneh20@gmail.com directly.',
        });
      }

      return res.status(200).json({ ok: true, delivered: true });
    } catch (err) {
      console.error('Contact API error:', err);
      return res.status(500).json({
        message: 'Unexpected error sending message. Please email jnimneh20@gmail.com directly.',
      });
    }
  }

  // Fallback when RESEND_API_KEY is not yet configured in environment
  console.info('[Contact Inquiry Received]', { name, email, length: message.length });
  return res.status(200).json({ ok: true, delivered: false });
}
