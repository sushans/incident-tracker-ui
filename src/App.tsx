import { useState } from "react";
import { Incidents, type Incident } from "./incidents";
import "./App.css";
import Header from "./components/Header/Header";
import FilterButton from "./components/FilterButton/FilterButton";
import AddNewIncident from "./components/AddNewIncident/AddNewIncident";
import IncidentList from "./components/IncidentList/IncidentList";
import useIncidentFilter from "./Hooks/useIncidentFilter";

export function App() {
 const [currentIncidents, setIncidents] = useState<Incident[]>(Incidents)
 const { currentFilter, displayIncidents, updateIncidentFilter } = useIncidentFilter(currentIncidents, 'all');

 function handleAddIncident(title: string) {
    const id = currentIncidents.length + 1;
    setIncidents((previous => [
      ...previous,
      { id, title, status: 'open'}
    ]))

 }
  
 return (
    <div className="app">
      <Header/>
      <main className="app-main">
        <AddNewIncident onAddIncident={handleAddIncident} />
        <section aria-labelledby="incident-list-heading">
          <div className="list-header">
            <h2 id="incident-list-heading">Incident List</h2>
            <span className="count-badge">{currentIncidents.length} incidents</span>
          </div>
          <div className="filter-buttons">
             <FilterButton
                text="All"
                isSelected={currentFilter === 'all'}
                updateFilter={() => updateIncidentFilter("all")}
             />
             <FilterButton
                text="Open"
                isSelected= {currentFilter=== 'open'}
                updateFilter={() => updateIncidentFilter("open")}
             /> 
          </div>

          <IncidentList Incidents={displayIncidents} />
        </section>
      </main>
    </div>
  );
}

export default App;