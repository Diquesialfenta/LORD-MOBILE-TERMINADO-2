import { RequestHandler } from "express";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
  locale: z.string().optional(),
});

export const handleContactPost: RequestHandler = (req, res) => {
  const parsed = ContactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten() });
  }

  const data = parsed.data;
  // Here you could send an email or push to a CRM. For now we just log safely.
  console.info("[CONTACT] New message:", {
    name: data.name,
    email: data.email,
    locale: data.locale,
    messagePreview: data.message.slice(0, 200),
  });

  return res.json({ ok: true });
};
