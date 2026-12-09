import { useState } from "react";
import { Incidents, type Incident } from "./incidents";
import "./App.css";

export function IncidentListItem({ id, title, status }: Incident) {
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

export function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Incident Tracker</h1>
      </header>

      <main className="app-main">
        <section aria-labelledby="incident-list-heading">
          <div className="list-header">
            <h2 id="incident-list-heading">Incident List</h2>
            <span className="count-badge">{Incidents.length} incidents</span>
          </div>

          <ul className="incident-list">
            {Incidents.map((item) => (
              <li key={item.id}>
                <IncidentListItem
                  id={item.id}
                  title={item.title}
                  status={item.status}
                />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;