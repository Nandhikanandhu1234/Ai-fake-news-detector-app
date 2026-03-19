import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [reason, setReason] = useState("");
  const [history, setHistory] = useState([]);

  const handleScan = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", {
        text: text,
      });

      setResult(res.data.prediction);
      setConfidence(res.data.confidence);
      setReason(res.data.reason);

      // Save history
      setHistory([
        { text: text, result: res.data.prediction },
        ...history,
      ]);

    } catch (error) {
      console.error(error);
      alert("❌ Backend connection error");
    }
  };

  return (
    <div className="app">

      {/* Header */}
      <div className="header">
        <h2>🛡️ Fake News Detector</h2>
        <p>AI-powered news verification system</p>
      </div>

      {/* Input */}
      <div className="search-box">
        <input
          placeholder="Paste news text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleScan}>Scan</button>
      </div>

      {/* Result */}
      {result && (
  <div className={`result ${result}`}>
    <h3>{result}</h3>
    <p>Confidence: {confidence}%</p>

    {/* 👇 ADD HERE */}
    <p>Reason: {reason}</p>

  </div>
)}
    

      {/* Cards */}
      <div className="grid">

        <div className="card">
          <h4>📰 Live Feed</h4>
          <p>Breaking News Updates</p>
        </div>

        <div className="card">
          <h4>🕘 Recent Scans</h4>
          {history.slice(0, 3).map((item, index) => (
            <p key={index}>
              {item.result} - {item.text.substring(0, 20)}...
            </p>
          ))}
        </div>

        <div className="card">
          <h4>📊 Score</h4>
          <p>{confidence}% Reliable</p>
        </div>

        <div className="card">
          <h4>🌐 Verified Sources</h4>
          <p>BBC, Reuters, CNN</p>
        </div>

      </div>

    </div>
  );
}

export default App;
