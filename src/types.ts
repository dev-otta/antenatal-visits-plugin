export interface AncScheduleRule {
  contactNumber: number;
  gaAtPreviousContactMin: number;
  gaAtPreviousContactMax: number;
  daysToAdd: number;
}

export interface CalculatedContact {
  contactNumber: number;
  contactDate: Date;
  gestationalAgeWeeks: number;
}

export interface LmpInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export interface ResultsTableProps {
  contacts: CalculatedContact[];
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
      ancContactNumber?: string;
    };
    programStages?: {
      firstContact?: string;
      followUpContact?: string;
    };
  };
  settings?: {
    autoCalculate?: boolean;
    dateFormat?: string;
    numberOfContacts?: number;
    calendar?: string;
    publicHolidays?: string[];
  };
}
