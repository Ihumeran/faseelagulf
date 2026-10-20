import { supabase } from '@/integrations/supabase/client';
import { aiScanSchema } from './aiScanResult';

export async function analyzeDatesWithAI(blob: Blob, signal: AbortSignal) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(blob.type)) {
    throw new Error('Use a JPG, PNG or WebP image.');
  }
  if (!blob.size || blob.size > 10 * 1024 * 1024) throw new Error('Choose an image smaller than 10 MB.');
  const image = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read image.'));
    reader.onerror = () => reject(new Error('Could not read image.'));
    reader.readAsDataURL(blob);
  });
  const { data, error } = await supabase.functions.invoke('classify-date-scan', { body: { image }, signal });
  if (error) {
    const context = 'context' in error ? error.context : null;
    if (context instanceof Response) {
      const body = await context.json().catch(() => null);
      if (typeof body?.message === 'string') throw new Error(body.message);
    }
    throw new Error('AI analysis is unavailable. Please try again later.');
  }
  return aiScanSchema.parse(data);
}