import React from "react";

import "./GaleriaIntereses.css";

// const handleClick = (event) => {
//     event.preventDefault();
//     console.log(object.target.textContent);
// };

const GaleriaIntereses = ({ intereses }) => {
    const handleClick = (event) => {
        event.preventDefault();
        console.log(event);
    };
    return (
        <>
            <h2>Temas</h2>
            <section className="gallery-container">
                {intereses.map((interes, index) => (
                    <button
                        className="interest-button"
                        key={index}
                        type="button"
                        onClick={handleClick}
                    >
                        {interes}
                    </button>
                ))}
            </section>
        </>
    );
};

export default GaleriaIntereses;
