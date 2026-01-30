import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  const callBackend = async () => {
    const res = await fetch("api/hello");
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial"}}>
      <h1>Hello World from React</h1>

      <button onClick={callBackend}>
        Call Backend API
      </button>

      <p>{message}</p>
    </div>
  );

}

export default App;