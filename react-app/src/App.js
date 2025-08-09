import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("Initial Title");
  const [reactUpdates, setReactUpdates] = useState(0);

  const changeTitleReact = () => {
    setTitle("Title Updated via React");
    setReactUpdates(prev => prev + 1);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{title}</h1>
      <p>React DOM Updates: {reactUpdates}</p>
      <button onClick={changeTitleReact}>Change Title (React)</button>
    </div>
  );
}

export default App;
