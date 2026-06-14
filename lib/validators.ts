import { z } from "zod";

export const cartItemSchema = z.object({
  productId: z.string().uuid(),
  slug: z.string().min(1),
  quantity: z.number().int().min(1).max(99)
});

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().trim().email(),
  shippingAddress: z.object({
    line1: z.string().trim().min(3).max(160),
    line2: z.string().trim().max(160).optional().or(z.literal("")),
    city: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(3).max(20),
    country: z.string().trim().min(2).max(80).default("United States")
  }),
  items: z.array(cartItemSchema).min(1)
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  subject: z.string().trim().max(140).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(2000)
});

export const newsletterSchema = z.object({ email: z.string().trim().email() });
