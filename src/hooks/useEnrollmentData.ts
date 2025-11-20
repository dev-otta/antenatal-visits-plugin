import { useDataQuery } from '@dhis2/app-runtime';

const enrollmentQuery = {
  enrollment: {
    resource: 'tracker/enrollments',
    id: ({ enrollmentId }: Record<string, unknown>) => enrollmentId as string,
    params: {
      fields:
        'enrollment,orgUnit,program,trackedEntityInstance,trackedEntity,events[event,programStage,occurredAt,scheduledAt,dataValues[dataElement,value]]',
    },
  },
};

export function useEnrollmentData(enrollmentId: string | null) {
  return useDataQuery(
    enrollmentQuery,
    {
      variables: { enrollmentId: enrollmentId || '' },
      lazy: !enrollmentId,
    }
  );
}

