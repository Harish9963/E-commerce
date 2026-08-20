import React, { useState, useEffect } from "react";

function Fact() {
  const [fact, setFact] = useState({});

  async function fetchData() {
    const data = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
    const response = await data.json();
    console.log(response);
    setFact(response);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>Random Fact</h2>
      <p>{fact.text}</p>

       
      <button onClick={fetchData}>Refresh Fact</button>
    </div>
  );
}

export default Fact;
