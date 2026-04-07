import { useState, useEffect } from "react";

function Stopwatchs() {
  const [time, setTime] = useState(0);
  const [status, setStatus] = useState("stopped"); // running, paused, stopped

  useEffect(() => {
    let interval;

    if (status === "running") {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [status]);

  function handleStart() {
    setTime(0);
    setStatus("running");
  }

  function handleStop() {
    setTime(0);
    setStatus("stopped");
  }

  function handlePause() {
    setStatus("paused");
  }

  function handleResume() {
    setStatus("running");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Stopwatch</h2>
      <h3>{time} seconds</h3>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleResume}>Resume</button>
    </div>
  );
}

export default Stopwatchs;