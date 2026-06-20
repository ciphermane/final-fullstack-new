import { useState } from "react";
import "./App.css";

function App() {
  const [votes, setVotes] = useState({
    bjp: 0,
    congress: 0,
    jds: 0,
  });

  const vote = (party) => {
    setVotes({
      ...votes,
      [party]: votes[party] + 1,
    });
  };

  return (
    <div className="container">
      <h1>Voting Application</h1>

      <div className="card">
        <h2>BJP</h2>
        <button onClick={() => vote("bjp")}>Vote</button>
        <p>Votes : {votes.bjp}</p>
      </div>

      <div className="card">
        <h2>Congress</h2>
        <button onClick={() => vote("congress")}>Vote</button>
        <p>Votes : {votes.congress}</p>
      </div>

      <div className="card">
        <h2>JDS</h2>
        <button onClick={() => vote("jds")}>Vote</button>
        <p>Votes : {votes.jds}</p>
      </div>
    </div>
  );
}

export default App;