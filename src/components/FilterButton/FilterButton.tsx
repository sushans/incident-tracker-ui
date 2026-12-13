import "./FilterButton.css";


type FilterButtonProps = {
  text: string;
  isSelected: boolean;
  updateFilter: () => void;
};


export default function FilterButton({ updateFilter, text, isSelected} : FilterButtonProps) {
    return (

        //    <button onClick={() => updateStatus('All')} className={`filter-btn ${ selectedStatus === 'All' ? "filter-btn--active" : ""}`}>All</button>
         
        <button type="button" onClick={() => updateFilter()} className={`filter-btn ${isSelected === true ? "filter-btn--active" : ""} `}>
            {text}    
        </button>

    );
    
}