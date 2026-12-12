import type { Incident}  from "../../incidents";
import "./IncidentListItem.css";


export default function IncidentListItem({ id, title, status }: Incident) {
  return (
    <article className="incident-card">
      <div className="incident-card-left">
        <span className="incident-id-badge">{id}</span>
        <div>
          <h3 className="incident-title">{title}</h3>
          <p className="incident-meta">ID: {id}</p>
        </div>
      </div>

      <span className={`status-pill status-${status}`}>{status}</span>
    </article>
   );
}   