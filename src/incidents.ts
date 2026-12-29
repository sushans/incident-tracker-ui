export type Status = 'open'| 'investigating'| 'resolved'

export type Incident = {
    id: string,
    title: string,
    status: Status
}


let Incidents: Incident[] = [
     {
        id: 'sssss',
        title: 'Melb Cup Incident1',
        status: 'open'
    },
    {
        id: 'ssssq22',
        title: 'Cup day Incident2',
        status: 'investigating'
    },
    {
        id: 'gggggggsss',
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
    return [
        ...currentIncidents,
        {...newIncident}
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







