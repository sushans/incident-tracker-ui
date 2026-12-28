import { useState } from "react";
import { Incidents, type Incident } from "./incidents";
import "./App.css";
import Header from "./components/Header/Header";
import FilterButton from "./components/FilterButton/FilterButton";
import AddNewIncident from "./components/AddNewIncident/AddNewIncident";
import IncidentList from "./components/IncidentList/IncidentList";
import { applyDisplayFilter, type displayFilters } from "./Utils/incident-utils";

export function App() {

  const defaultFilter = 'all';
  const totalNumberIncidents = Incidents.length;

  const [currentFilter, setCurrentIncidentFilter] = useState<displayFilters>(defaultFilter);

  const incidentsToDisplay = applyDisplayFilter(Incidents, currentFilter)
  const [currentIncidents, setIncidents] = useState<Incident[]>(incidentsToDisplay);
 

  function updateIncidentFilter (filterType: displayFilters) {
    setCurrentIncidentFilter(filterType)
  }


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
            <span className="count-badge">{totalNumberIncidents} incidents</span>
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

          <IncidentList Incidents={incidentsToDisplay} />
        </section>
      </main>
    </div>
  );
}

export default App;