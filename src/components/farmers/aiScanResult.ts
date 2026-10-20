import { z } from 'zod';

export const aiScanSchema = z.object({
  containsDates: z.boolean(),
  variety: z.enum(['Khalas', 'Fard', 'Khasab', 'Barni', 'Naghal', 'Mejdool']).nullable(),
  grade: z.enum(['premium', 'standard', 'low']).nullable(),
  varietyConfidence: z.number().finite().min(0).max(1),
  gradeConfidence: z.number().finite().min(0).max(1),
  reasonEn: z.string().trim().min(1).max(1500),
  reasonAr: z.string().trim().min(1).max(1500),
}).refine(value => !value.containsDates || (value.variety !== null && value.grade !== null), 'Missing classification');

export type AiScanResult = z.infer<typeof aiScanSchema>;