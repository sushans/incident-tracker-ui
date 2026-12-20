export type Status = 'open'| 'investigating'| 'resolved'

export type Incident = {
    id?: number,
    title: string,
    status?: Status
}


export function filterIncidentsByStatus(incidents:Incident[], status: Status): Incident[] {
    return incidents.filter((Incident: Incident) => Incident.status === status );
}

export function addIncident (newIncident: Incident) {
    const id = Incidents.length + 1;
    Incidents.push({ ...newIncident, status: 'open', id});
}

export const Incidents: Array<Incident> = [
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

