import { addDays } from 'date-fns';
import { CalculatedVisit } from '../types';
import { findScheduleRule } from './scheduleRuleFinder';
import { adjustToWorkingDay } from './dateAdjustments';
import {
  calculateLmpFromGestationalAge,
  calculateGestationalAgeFromDates,
} from './gestationalAgeCalculator';

export function calculateAncVisitSchedule(
  currentGestationalAge: number,
  referenceDate: Date = new Date(),
  publicHolidays: string[] = []
): CalculatedVisit[] {
  const lmpDate = calculateLmpFromGestationalAge(currentGestationalAge, referenceDate);
  const visits: CalculatedVisit[] = [];

  let previousVisitDate = referenceDate;
  let previousGestationalAge = currentGestationalAge;

  visits.push({
    visitNumber: 1,
    visitDate: referenceDate,
    gestationalAgeWeeks: currentGestationalAge,
  });

  for (let visitNumber = 2; visitNumber <= 8; visitNumber++) {
    const rule = findScheduleRule(visitNumber, previousGestationalAge);

    if (!rule) {
      console.warn(
        `No rule found for visit ${visitNumber} with GA ${previousGestationalAge}`
      );
      break;
    }

    let currentVisitDate = addDays(previousVisitDate, rule.daysToAdd);
    currentVisitDate = adjustToWorkingDay(currentVisitDate, publicHolidays);

    const gestationalAgeAtVisit = calculateGestationalAgeFromDates(
      lmpDate,
      currentVisitDate
    );

    visits.push({
      visitNumber,
      visitDate: currentVisitDate,
      gestationalAgeWeeks: gestationalAgeAtVisit,
    });

    previousVisitDate = currentVisitDate;
    previousGestationalAge = gestationalAgeAtVisit;
  }

  return visits;
}

