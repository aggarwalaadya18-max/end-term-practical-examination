//create a react application with the following pages- home, about, contact.p
//implement routing using react router so that navigation between pages works without reloading pages


// App.js

import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  // Increment Function
  const increment = () => {
    setCount(count + 1);
  };

  // Decrement Function
  const decrement = () => {
    setCount(count - 1);
  };

  // Reset Function
  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Counter Application</h1>

      <h2>Count: {count}</h2>

      <button onClick={increment} style={{ margin: "10px" }}>
        Increment
      </button>

      <button onClick={decrement} style={{ margin: "10px" }}>
        Decrement
      </button>

      <button onClick={reset} style={{ margin: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default App;

