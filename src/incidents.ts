export type Status = 'open'| 'investigating'| 'resolved'

export type Incident = {
    id?: number,
    title: string,
    status?: Status
}


let Incidents: Incident[] = [
     {
        id: 1,
        title: 'Melb Cup Incident1',
        status: 'open'
    },
    {
        id: 2,
        title: 'Cup day Incident2',
        status: 'investigating'
    },
    {
        id: 3,
        title: 'Runawya Bride',
        status: 'resolved'
    }
];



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
    const id = Incidents.length + 1;
    return [
        ...currentIncidents,
        { id, status: 'open', ...newIncident}
    ];
}

/**
 * 
 * @param signal 
 * @returns 
 */
export function getIncidentsList () : Incident []{
    return Incidents;
        
}







