import type { Incident}  from "../../incidents";
import "./IncidentListItem.css";
import { Ticket } from "lucide-react";


export default function IncidentListItem({ id, title, status }: Incident) {
  return (
    <article className="incident-card">
      <div className="incident-card-left">
        <span className="incident-id-badge"><Ticket size={18} /></span>
        <div>
          <h3 className="incident-title">{title}</h3>
          <p className="incident-meta">ID: {id}</p>
        </div>
      </div>

      <span className={`status-pill status-${status}`}>{status}</span>
    </article>
   );
}   