import { useState, useEffect } from "react";
import Menu from "./Menu";
import SCP from "./SCP";
import "./App.css";

// Fetch SCP data
function fetchData() {
  return fetch(
    "https://raw.githubusercontent.com/TuhakarainaB/scp_json/refs/heads/master/scp.json"
  ).then((response) => response.json());
}

function App() {
  const [scps, setSCPS] = useState([]);
  const [selectedSCP, setSelectedSCP] = useState(null);

  useEffect(() => {
    fetchData().then((data) => setSCPS(data));
  }, []);

  return (
    <div className="app-container">
      <h1>SCP React Application</h1>
      <div className="content-layout">
        <Menu scps={scps} onSelect={setSelectedSCP} selected={selectedSCP} />
        {selectedSCP && <SCP selectedSCP={selectedSCP} />}
      </div>
    </div>
  );
}

export default App;
