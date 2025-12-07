import React from "react";

function SecondsCounter({ seconds }) {

    const digits = seconds.toString().padStart(6, "0").split("");

    return (
        <div className="bigCounter">

            <div className="digit">
                <i className="fa-solid fa-clock"></i>
            </div>

            {digits.map((n, i) => (
                <div key={i} className="digit">{n}</div>
            ))}

        </div>
    );
}

export default SecondsCounter;

