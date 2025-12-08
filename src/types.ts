export interface AncScheduleRule {
  visitNumber: number;
  gaAtPreviousVisitMin: number;
  gaAtPreviousVisitMax: number;
  daysToAdd: number;
}

export interface CalculatedVisit {
  visitNumber: number;
  visitDate: Date;
  gestationalAgeWeeks: number;
}

export interface LmpInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export interface ResultsTableProps {
  visits: CalculatedVisit[];
  dateFormat?: string;
  calendar?: string;
}

export interface TrackerEnrollment {
  enrollment?: string;
  orgUnit?: string;
  program?: string;
  trackedEntityInstance?: string;
  trackedEntity?: string;
  events?: TrackerEvent[];
}

export interface TrackerEvent {
  event?: string;
  programStage?: string;
  occurredAt?: string;
  scheduledAt?: string;
  dataValues?: DataValue[];
}

export interface DataValue {
  dataElement: string;
  value: string;
}

export interface PluginProps {
  enrollmentId?: string;
  eventId?: string;
  teiId?: string;
}

export interface PluginConfig {
  metadata: {
    dataElements: {
      gestationalAge: string;
      ancVisitNumber?: string;
    };
    programStages?: {
      firstVisit?: string;
      followUpVisit?: string;
    };
  };
  settings?: {
    autoCalculate?: boolean;
    dateFormat?: string;
    numberOfVisits?: number;
    calendar?: string;
    publicHolidays?: string[];
  };
}
