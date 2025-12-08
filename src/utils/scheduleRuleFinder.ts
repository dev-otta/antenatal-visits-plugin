import { AncScheduleRule } from '../types';
import { scheduleRules } from '../data/scheduleRules';

export function findScheduleRule(
  contactNumber: number,
  gestationalAgeAtPrevious: number
): AncScheduleRule | undefined {
  return scheduleRules.find(
    (rule) =>
      rule.contactNumber === contactNumber &&
      gestationalAgeAtPrevious >= rule.gaAtPreviousContactMin &&
      gestationalAgeAtPrevious <= rule.gaAtPreviousContactMax
  );
}
