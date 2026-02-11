import React from "react";
import './ErrorPage.css'
export default function ErrorPage({ onBack }) {
  return (
    <div className="Error">
      <h1>⚠️ 404 Error</h1>
      <h2>Page Not Found</h2>
      <p>This page is currently unavailable.</p>

      <button onClick={onBack} >
        ⬅ Back to Home
      </button>
    </div>
  );
}

