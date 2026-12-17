import type { BookId, StudyItem } from '../types';
import { PEP_GRADE_1_2 } from './pepGrade12';
import { PEP_GRADE_3A } from './pepGrade3A';
import { PEP_GRADE_3B } from './pepGrade3B';
import { PEP_GRADE_4 } from './pepGrade4';
import { PEP_GRADE_5 } from './pepGrade5';
import { PEP_GRADE_6 } from './pepGrade6';

export const BUILTIN_PEP_ITEMS: StudyItem[] = [
  ...PEP_GRADE_1_2,
  ...PEP_GRADE_3A,
  ...PEP_GRADE_3B,
  ...PEP_GRADE_4,
  ...PEP_GRADE_5,
  ...PEP_GRADE_6
];

export function getAllItems(customItems: StudyItem[] = []): StudyItem[] {
  return [...customItems, ...BUILTIN_PEP_ITEMS];
}

export function getItemsForScope(
  allItems: StudyItem[],
  bookId: Exclude<BookId, 'CUSTOM'>,
  unitNumber = 0
): StudyItem[] {
  // Always include custom teacher items at top when practicing the active scope
  const custom = allItems.filter((i) => i.isCustom);
  const scoped = allItems.filter((i) => {
    if (i.bookId !== bookId) return false;
    if (unitNumber > 0 && i.unitNumber !== unitNumber) return false;
    return true;
  });
  return [...custom, ...scoped];
}
