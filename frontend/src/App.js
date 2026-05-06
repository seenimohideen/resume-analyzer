import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a resume file");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/analyze",
        formData
      );

      setResult(res.data); // show result → hide upload
    } catch (error) {
      console.error(error);
      alert("Error uploading file");
    }
  };

  //  Back button function
  const handleBack = () => {
    setResult(null);
    setFile(null);
  };

  return (
    <div className="container">
      <h2 className="title">Resume Analyzer</h2>

      {/* SHOW UPLOAD ONLY WHEN NO RESULT */}
      {!result && (
        <div className="upload-box">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <br />
          <button onClick={handleUpload}>Analyze Resume</button>
        </div>
      )}

      {/* SHOW RESULT ONLY AFTER ANALYSIS */}
      {result && (
        <div className="result-box">
          <div className="score">ATS Score: {result.score}%</div>

          <h4>Skills Found</h4>
          <ul>
            {result.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          {/* Back Button */}
          <button onClick={handleBack} style={{ marginTop: "15px" }}>
            Back
          </button>
        </div>
      )}
    </div>
  );
}

export default App;