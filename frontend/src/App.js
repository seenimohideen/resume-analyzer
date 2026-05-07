import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false); // ✅ NEW

  const handleUpload = async () => {

    if (!file) {
      alert("Please select a resume file");
      return;
    }

    setLoading(true); // ✅ START LOADING

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post(
        "https://resume-analyzer-1-xs6i.onrender.com/analyze",
        formData
      );

      setResult(res.data);

    } catch (error) {
      console.error(error);
      alert("Error uploading file");
    }

    setLoading(false); // ✅ STOP LOADING
  };

  const handleBack = () => {
    setResult(null);
    setFile(null);
  };

  return (
    <div className="container">

      <div className="main-card">

        <h1 className="title">AI Resume Analyzer</h1>

        <p className="subtitle">
          Upload your resume and get ATS score analysis with detected skills instantly.
        </p>

        {/* LOADING UI */}
        {loading && (
          <div className="loader-box">
            <div className="spinner"></div>
            <p>Analyzing your resume...</p>
          </div>
        )}

        {/* UPLOAD SECTION */}
        {!result && !loading && (
          <div className="upload-box">

            <div className="upload-icon">📄</div>

            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />

            {file && (
              <div className="file-name">
                Selected: {file.name}
              </div>
            )}

            <button
              className="analyze-btn"
              onClick={handleUpload}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze Resume"}
            </button>

          </div>
        )}

        {/* RESULT */}
        {result && (
          <div className="result-box">

            <div
              className="score-circle"
              style={{ "--score": result.score }}
            >
              <div className="score-text">
                <h2>{result.score}%</h2>
                <span>ATS SCORE</span>
              </div>
            </div>

            <h3 className="skills-title">Detected Skills</h3>

            <div className="skills-grid">
              {result.skills.map((skill, index) => (
                <div className="skill-chip" key={index}>
                  {skill}
                </div>
              ))}
            </div>

            <button className="back-btn" onClick={handleBack}>
              Analyze Another Resume
            </button>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;