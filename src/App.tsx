import { useState } from "react";
import { type Incident, addIncident } from "./incidents";
import "./App.css";
import Header from "./components/Header/Header";
import FilterButton from "./components/FilterButton/FilterButton";
import AddNewIncident from "./components/AddNewIncident/AddNewIncident";
import IncidentList from "./components/IncidentList/IncidentList";
import { applyDisplayFilter, type displayFilters } from "./Utils/incident-utils";

export function App() {

   let initIncidentStore: Array<Incident> = [
   {
        id: 'indddddddd',
        title: 'Melb Cup Incident1',
        status: 'open'
    },
    {
        id: 'ddsswwwwwww',
        title: 'Cup day Incident2',
        status: 'investigating'
    },
    {
        id: 'ddddddssssss',
        title: 'Runawya Bride',
        status: 'resolved'
    }

  ];

  let incidentsToDisplay = applyDisplayFilter(initIncidentStore);
  let totalNumberIncidents = incidentsToDisplay.length;

  const [currentFilter, setCurrentIncidentFilter] = useState<displayFilters>('all');
  const [currentIncidents, setIncidents] = useState<Incident[]>(initIncidentStore);
 

  function updateIncidentFilter (filterType: displayFilters) {
    setCurrentIncidentFilter(filterType)
    incidentsToDisplay = applyDisplayFilter(initIncidentStore, filterType);
    setIncidents(incidentsToDisplay);
    
  }


 function handleAddIncident(title: string) {
    const id = crypto.randomUUID();
    initIncidentStore = addIncident({
      id,
      title,
      status:'open'
    }, initIncidentStore);
    incidentsToDisplay = applyDisplayFilter(initIncidentStore);
    setCurrentIncidentFilter('all');
    setIncidents(incidentsToDisplay);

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

          <IncidentList Incidents={currentIncidents} />
        </section>
      </main>
    </div>
  );
}

export default App;