import { z } from 'zod';

export const seedCodeSchema = z.string().regex(/^620\d{2}$/, 'Enter a 5-digit code starting with 620');
export const creditsToOmr = (credits: number) => credits / 200;
export const seedCodeCredits = (code: string) => Number(seedCodeSchema.parse(code).slice(-2));
export const profileSchema = z.object({ full_name: z.string().trim().min(1).max(120), phone: z.string().trim().max(40) });
export const documentSchema = z.object({ holder_name: z.string().trim().min(2).max(120), registration_number: z.string().regex(/^[A-Za-z0-9/-]{3,40}$/) });
export const addressSchema = z.object({ label: z.string().trim().min(1).max(60), recipient: z.string().trim().min(1).max(120), address_line: z.string().trim().min(1).max(500), city: z.string().trim().min(1).max(120), phone: z.string().trim().max(40) });