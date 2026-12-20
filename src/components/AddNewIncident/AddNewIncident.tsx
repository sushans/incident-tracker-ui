import './AddNewIncident.css';
import { useState, type SyntheticEvent } from "react";

type AddNewIncidentProps = {
  onAddIncident: (title: string) => void;
};

export default function AddNewIncident({ onAddIncident} : AddNewIncidentProps) {
    const [formErrors, setFormErrors] = useState({
        title: false

    });


    function handleSubmission(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const rawTitle = formData.get("title");
        const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
        if (!title) {
            setFormErrors((previous) => ({
                ...previous,
                title: true

            }));
            return;
        } 

        onAddIncident(title);
        setFormErrors({ title: false });
        form.reset();
      
    }

    function handleTitleFocus(element: string) {
        setFormErrors((previous) => ({
            ...previous,
            [element]: false

        }))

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
            aria-invalid={formErrors.title}
            aria-describedby={formErrors.title ? "incident-title-error" : undefined}
            onFocus={() => handleTitleFocus('title')}
            />
            {formErrors.title && (
            <p id="incident-title-error" className="add-incident-error" role="alert">
                Enter an incident title
            </p>
            )}
            <button type="submit" className="add-incident-btn">Add incident</button>
        </form>
        </section>

    );


}