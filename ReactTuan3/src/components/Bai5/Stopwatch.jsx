import React, { useState, useRef } from "react";

function Stopwatch() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalId = useRef(null);
  const lapInputRef = useRef(null);
  const [laps, setLaps] = useState([]);

  const start = () => {
    if (!intervalId.current) {
      setRunning(true);
      intervalId.current = setInterval(() => setMs((ms) => ms + 10), 10);
    }
  };
  const pause = () => {
    setRunning(false);
    clearInterval(intervalId.current);
    intervalId.current = null;
  };
  const reset = () => {
    setMs(0);
    setRunning(false);
    clearInterval(intervalId.current);
    intervalId.current = null;
    setLaps([]);
  };
  const addLap = () => {
    setLaps((laps) => [...laps, { name: lapInputRef.current.value, ms }]);
    lapInputRef.current.value = "";
    lapInputRef.current.focus();
  };

  return (
    <div>
      <h2>Stopwatch</h2>
      <div>{ms} ms</div>
      <button onClick={start} disabled={running}>
        Start
      </button>
      <button onClick={pause} disabled={!running}>
        Pause
      </button>
      <button onClick={reset}>Reset</button>
      <input ref={lapInputRef} placeholder="Lap name" />
      <button onClick={addLap}>Add Lap</button>
      <ul>
        {laps.map((lap, i) => (
          <li key={i}>
            {lap.name}: {lap.ms} ms
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Stopwatch;
