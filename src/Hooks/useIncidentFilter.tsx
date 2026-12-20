import { useState } from "react"
import type { Incident } from "../incidents";
import { filterIncidentsByStatus } from "../incidents";
import type { Status } from "../incidents";
import { useMemo } from "react";

export type FilterStatus = 'all' | Status;

export default function useIncidentFilter(incidents: Incident[], defaultFilter: FilterStatus = 'all') {

    const [currentFilter, setCurrentIncidentFilter] = useState<FilterStatus>(defaultFilter);

    function updateIncidentFilter (filter: FilterStatus) {
        setCurrentIncidentFilter(filter)
    }

   const displayIncidents = useMemo(
  () =>
    currentFilter === "all"
      ? incidents
      : filterIncidentsByStatus(incidents, currentFilter),
  [incidents, currentFilter] // dependency array
);

    return {
       currentFilter, 
       displayIncidents,
       updateIncidentFilter

    }

}