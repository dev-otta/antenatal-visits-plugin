import { addDays } from 'date-fns';
import { CalculatedContact } from '../types';
import { findScheduleRule } from './scheduleRuleFinder';
import { adjustToWorkingDay } from './dateAdjustments';
import {
  calculateLmpFromGestationalAge,
  calculateGestationalAgeFromDates,
} from './gestationalAgeCalculator';

export function calculateAncContactSchedule(
  currentGestationalAge: number,
  referenceDate: Date = new Date(),
  publicHolidays: string[] = []
): CalculatedContact[] {
  const lmpDate = calculateLmpFromGestationalAge(currentGestationalAge, referenceDate);
  const contacts: CalculatedContact[] = [];

  let previousContactDate = referenceDate;
  let previousGestationalAge = currentGestationalAge;

  contacts.push({
    contactNumber: 1,
    contactDate: referenceDate,
    gestationalAgeWeeks: currentGestationalAge,
  });

  for (let contactNumber = 2; contactNumber <= 8; contactNumber++) {
    const rule = findScheduleRule(contactNumber, previousGestationalAge);

    if (!rule) {
      console.warn(
        `No rule found for contact ${contactNumber} with GA ${previousGestationalAge}`
      );
      break;
    }

    let currentContactDate = addDays(previousContactDate, rule.daysToAdd);
    currentContactDate = adjustToWorkingDay(currentContactDate, publicHolidays);

    const gestationalAgeAtContact = calculateGestationalAgeFromDates(
      lmpDate,
      currentContactDate
    );

    contacts.push({
      contactNumber,
      contactDate: currentContactDate,
      gestationalAgeWeeks: gestationalAgeAtContact,
    });

    previousContactDate = currentContactDate;
    previousGestationalAge = gestationalAgeAtContact;
  }

  return contacts;
}
