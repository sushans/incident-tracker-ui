import { useState } from "react";
import { Incidents, filterIncidentsByStatus } from "./incidents";
import "./App.css";
import Header from "./components/Header/Header";
import IncidentListItem  from "./components/IncidentListItem/IncidentListItem";


export function App() {
  const [selectedStatus, updateStatus] = useState<string>('All');
  let incidentsToDisplay = Incidents;

  if (selectedStatus === 'Open') {
    incidentsToDisplay = filterIncidentsByStatus(Incidents, 'open');
  }

  return (
    <div className="app">
      <Header/>
      <main className="app-main">
        <section aria-labelledby="incident-list-heading">
          <div className="list-header">
            <h2 id="incident-list-heading">Incident List</h2>
            <span className="count-badge">{Incidents.length} incidents</span>
          </div>
          <div className="filter-buttons">
            <button onClick={() => updateStatus('All')} className={`filter-btn ${ selectedStatus === 'All' ? "filter-btn--active" : ""}`}>All</button>
            <button onClick={() => updateStatus('Open')} className={`filter-btn ${selectedStatus === 'Open'? "filter-btn--active" : "" }`}>Open</button>
          </div>

          <ul className="incident-list">
            {incidentsToDisplay.map((item) => (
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