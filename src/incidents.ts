type Status = 'open'| 'investigating'| 'resolved'

export type Incident = {
    id: number,
    title: string,
    status: Status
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

