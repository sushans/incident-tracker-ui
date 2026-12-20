import './AddNewIncident.css';
import type { SyntheticEvent } from "react";

type AddNewIncidentProps = {
  onAddIncident: (title: string) => void;
};

export default function AddNewIncident({ onAddIncident} : AddNewIncidentProps) {

    function handleSubmission(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const rawTitle = formData.get("title");
        const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
        if (!title) return;

        onAddIncident(title);
        form.reset();
      
    }


    return (
        <section className="new-incident-card" aria-labelledby="new-incident-heading">
        <h2 id="new-incident-heading" className="new-incident-title">New Incident</h2>
        <form className="add-incident-form" onSubmit={handleSubmission}>
            <label htmlFor="incident-title" className="add-incident-label">Incident title</label>
            <input
            id="incident-title"
            name="title"
            type="text"
            className="add-incident-input"
            placeholder="e.g. Printer offline"
            required
            />
            <button type="submit" className="add-incident-btn">Add incident</button>
        </form>
        </section>

    );


}