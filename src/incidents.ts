export type Status = 'open'| 'investigating'| 'resolved'

export type Incident = {
    id: string,
    title: string,
    status: Status
}






/**
 * 
 * @param incidents 
 * @param status 
 * @returns 
 */
export function filterIncidentsByStatus(incidents:Incident[], status: Status): Incident[] {
    return incidents.filter((Incident: Incident) => Incident.status === status );
}

/**
 * 
 * @param newIncident 
 */
export function addIncident (newIncident: Incident, currentIncidents: Incident[]) : Incident[] {
    return [
        ...currentIncidents,
        {...newIncident}
    ];
}









