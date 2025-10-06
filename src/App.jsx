import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ConferenceExpensePlannerapp from "./Components/ConferenceExpensePlannerapp";
import ExpensePlanner from "./Components/ExpensePlanner";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ConferenceExpensePlannerapp />} />
        <Route path="/planner" element={<ExpensePlanner />} />
      </Routes>
    </Router>
  );
}

export default App;
