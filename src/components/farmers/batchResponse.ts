import type { Analysis } from './dateClassifier';
import { ROUTES, STANDARDS } from './routing';

export const batchResponse = (userId: string, result: Pick<Analysis, 'variety' | 'grade'>, accepted: boolean) => ({
  user_id: userId,
  variety: result.variety,
  grade: STANDARDS[result.grade].title.en,
  product_line: ROUTES[result.grade].productLine.en,
  estimated_rate: ROUTES[result.grade].rate,
  accepted,
});