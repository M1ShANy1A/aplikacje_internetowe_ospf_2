import { useState } from "react";

function Section(props) {
    const [isOpen, setIsOpen] = useState(true);

    function toggleSection() {
        setIsOpen(!isOpen);
    }

    let headerClass = "section-header";
    let buttonText = "Zwiń";
    if (isOpen === false) {
        headerClass = "section-header closed";
        buttonText = "Rozwiń";
    }

    return (
        <section id={props.id}>
            <div className={headerClass}>
                <h2>{props.title}</h2>
                <button className="section-button" type="button" onClick={toggleSection} aria-expanded={isOpen}>
                    {buttonText}
                </button>
            </div>
            {isOpen && <div>{props.children}</div>}
        </section>
    );
}

export default Section;
