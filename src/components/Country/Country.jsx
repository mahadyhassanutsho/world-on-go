import { useState } from "react";

import "./Country.css";

export default function Country({ country }) {
  const [visited, setVisited] = useState(false);

  const handleVisit = () => {
    setVisited((visited) => !visited);
  };

  return (
    <div className={`country-card ${visited && "visited"}`}>
      <h2>{country.name.common}</h2>
      <img src={country.flags.flags.svg} alt={country.flags.flags.alt} />

      <p>
        <strong>Continents: </strong> {country.continents.continents}
      </p>
      <p>
        <strong>Population: </strong> {country.population.population}
      </p>

      <button onClick={handleVisit}>
        {visited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
}
