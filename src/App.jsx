import React, { useState, useEffect } from 'react';
import app from './firebase'; // Import our firebase config
import './App.css';

function App() {
  const [firebaseStatus, setFirebaseStatus] = useState("Checking...");
  const [hasAccess, setHasAccess] = useState(true);

  useEffect(() => {
    try {
      if (app) {
        setFirebaseStatus("✅ Connected Successfully to free Spark plan: " + app.options.projectId);
      } else {
        setFirebaseStatus("❌ Failed to connect to Firebase.");
      }
    } catch (error) {
      setFirebaseStatus("❌ Error: " + error.message);
    }
  }, []);

  return (
    <div className="container py-4" id="examinations-content">
      {/* Firebase Status Banner */}
      <div className="alert alert-secondary text-center mb-4">
        <h5 className="mb-1 text-muted">Firebase Demo App 🚀</h5>
        <small style={{ fontWeight: "bold", color: firebaseStatus.includes("✅") ? "green" : "red" }}>
          Status: {firebaseStatus}
        </small>
      </div>

      {!hasAccess ? (
        <div id="exam-access-denied" className="alert alert-danger m-4">
          <h4><i className="bi bi-exclamation-triangle-fill me-2"></i>Access Denied</h4>
          <p>You do not have permission to view or manage the examinations section. Please contact the administrator.</p>
        </div>
      ) : (
        <div id="exam-interface-wrapper">
          <div className="card shadow-sm">
            <div className="card-header bg-white py-3">
              <div className="row g-3 align-items-end">
                <div className="col-md-6 col-lg-2">
                  <label htmlFor="exam-class-filter" className="form-label fw-bold">1. Class:</label>
                  <select id="exam-class-filter" className="form-select"></select>
                </div>
                <div className="col-md-6 col-lg-2">
                  <label htmlFor="exam-term-filter" className="form-label fw-bold">2. Term:</label>
                  <select id="exam-term-filter" className="form-select"></select>
                </div>
                <div className="col-md-6 col-lg-2">
                  <label htmlFor="exam-session-filter" className="form-label fw-bold">3. Session:</label>
                  <input type="number" id="exam-session-filter" className="form-control" placeholder="e.g., 2025" />
                </div>
                <div className="col-md-6 col-lg-3">
                  <label htmlFor="exam-subject-filter" className="form-label fw-bold">4. Subject:</label>
                  <select id="exam-subject-filter" className="form-select"></select>
                </div>
                <div className="col-md-12 col-lg-3">
                  <label htmlFor="exam-language-filter" className="form-label fw-bold">Message Language:</label>
                  <select id="exam-language-filter" className="form-select" defaultValue="urdu">
                    <option value="urdu">Urdu</option>
                    <option value="english">English</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="card-body">
              <div id="exam-student-list-container" className="table-responsive">
                <div className="alert alert-info text-center">
                  <p className="mb-0">Please select all filters to load student list for marks entry.</p>
                </div>
              </div>
              <div id="exam-loader" className="text-center d-none p-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2 text-muted">Loading students...</p>
              </div>
            </div>
            <div id="exam-card-footer" className="card-footer text-end">
              <button id="save-all-marks-btn" className="btn btn-primary btn-lg">
                <i className="bi bi-save-fill me-2"></i>Save All Marks
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
