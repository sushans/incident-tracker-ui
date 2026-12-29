
import { filterIncidentsByStatus } from "../incidents";
import type { Incident, Status } from "../incidents";

export type displayFilters = 'all'| Status;

/**
 * 
 * @param incidents 
 * @param status 
 * @returns Incident[]
 */
export function applyDisplayFilter (incidents: Incident[], status: displayFilters = 'all') : Incident [] {
    if (status === 'all') {
        return incidents;
    }

    return filterIncidentsByStatus(incidents, status)

}