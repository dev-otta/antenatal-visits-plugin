import { AncScheduleRule } from '../types';
import { scheduleRules } from '../data/scheduleRules';

export function findScheduleRule(
  visitNumber: number,
  gestationalAgeAtPrevious: number
): AncScheduleRule | undefined {
  return scheduleRules.find(
    (rule) =>
      rule.visitNumber === visitNumber &&
      gestationalAgeAtPrevious >= rule.gaAtPreviousVisitMin &&
      gestationalAgeAtPrevious <= rule.gaAtPreviousVisitMax
  );
}

