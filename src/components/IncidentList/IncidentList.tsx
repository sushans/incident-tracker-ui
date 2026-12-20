import type { Incident } from "../../incidents";
import IncidentListItem from "../IncidentListItem/IncidentListItem";

type IncidentListProps = {
  Incidents: Incident[];
};


export default function IncidentList({ Incidents = []} : IncidentListProps) {
    const safeIncidents = Array.isArray(Incidents) ? Incidents : [];
    return (
        <ul className="incident-list">
                    {safeIncidents.map((item) => (
                      <li key={item.id}>
                        <IncidentListItem
                          id={item.id}
                          title={item.title}
                          status={item.status}
                        />
                      </li>
                    ))}
                  </ul>

    );
}