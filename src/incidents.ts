export type Status = 'open'| 'investigating'| 'resolved'

export type Incident = {
    id?: number,
    title: string,
    status?: Status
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
export function addIncident (newIncident: Incident) {
    const id = Incidents.length + 1;
    Incidents.push({ ...newIncident, status: 'open', id});
}

/**
 * 
 * @param signal 
 * @returns 
 */
export default async function getIncidentsList (signal?: AbortSignal) : Promise<Incident []> {
    const url = 'www.example.com';
    const response = await fetch(url, { signal});
            
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
        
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

