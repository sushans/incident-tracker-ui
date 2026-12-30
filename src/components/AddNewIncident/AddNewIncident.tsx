import './AddNewIncident.css';
import { useState, type SyntheticEvent } from "react";
import { AddNewFormValidationSchema } from './AddNewFormValidationSchema';

type AddNewIncidentProps = {
  onAddIncident: (title: string) => void;
};

export default function AddNewIncident({ onAddIncident} : AddNewIncidentProps) {
    const [formErrors, setFormErrors] = useState<Record<string, string>[]>([]);


    function handleSubmission(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const rawTitle = formData.get("title");

        const result = AddNewFormValidationSchema.safeParse({
            title : rawTitle
        });

        if (!result.success) {
            const formattedErrors = result.error.issues.map((issue) => ({
                [String(issue.path[0] ?? "form")]: issue.message,
            }));
            setFormErrors(formattedErrors);
            return;
        }
        
        
        /*const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
        if (!title) {
            setFormErrors((previous) => ({
                ...previous,
                title: true

            }));
            return; 
        } */

        onAddIncident(result.data.title);
        setFormErrors([]);
        form.reset();
      
    }

    function handleTitleFocus() {
        setFormErrors([])

    }
    
    const titleError = formErrors.find((err) => "title" in err)?.title;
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
            aria-invalid={Boolean(titleError)}
            aria-describedby={titleError ? "incident-title-error" : undefined}
            onFocus={() => handleTitleFocus()}
            />
            {titleError && (
            <p id="incident-title-error" className="add-incident-error" role="alert">
                {titleError}
            </p>
            )}
            <button type="submit" className="add-incident-btn">Add incident</button>
        </form>
        </section>

    );


}